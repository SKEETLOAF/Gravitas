"""Deterministic FP05/09 stress probe. Run with Python 3.10+ from any directory."""
import json
from pathlib import Path

src = Path(__file__).resolve().parents[2] / 'design/fixtures/first-combat-balance-v1.json'
data = json.loads(src.read_text())
S = data['stats']
B = next(e for e in data['enemies'] if e['id'] == 'boss')
K = data['config']['defenseK']
skills = {s['name']: s for s in data['skills']}
W, C = 'Martial Discipline', 'Luminous Verse'
A, H, P, M, D = 'Cleave', 'Heal', 'Protect', 'Smite', 'Shield Bash'
assert all(set(skills[x]['weapon']) & {'Sword', 'Shield'} for x in (W,C,A,H,P,M,D))


def fight(mode, pressure=1, regen=4, aim=False, hitch=0, atk=1, matk=1, pattern="flat", temporary=False):
    """Centiseconds. Single actor under all pressure. No ally, travel or random rolls.
    hitch = test delay in seconds on each swap. aim = next direct attack per exposure.
    Core chains are atomic at completion, so timing is conservative for the last hit.
    """
    hp, enemy, energy, armor = S['health'], B['health'], S['energy'], B['armor']
    now = shield = expiry = swaps = first_break = saved = spent = 0
    interval = round(B['attackInterval']*100)
    hit = interval
    ready, aimed = {}, set()
    role = W
    cycle = iter(())
    assert pattern in ("flat","interrupt","charge","recovery")
    charge = 1500 if pattern in ("charge","recovery") else 10**9
    while now < 9000:
        def legal(x):
            s = skills[x]
            return (ready.get(x, 0) <= now and energy >= s['energy']
                    and (x != H or hp <= S['health'] - S['matk']*3*matk))

        if mode == 'core':
            action = W
        elif mode == 'rush':
            action = next(x for x in (A,D,W) if legal(x))
        elif mode == 'cycle':
            # Offensive loop checks each support slot once per round.
            action = None
            while action is None:
                x = next(cycle, None)
                if x is None:
                    cycle = iter((A,D,W,'swap',H,P,M,C,'swap'))
                elif x == 'swap' or legal(x):
                    action = x
        elif mode == 'reserve':
            # Leave the cost of one Heal unspent. Re-evaluate at every boundary.
            if role == C:
                action = H if legal(H) else 'swap'
            elif hp <= S['health']*.65 and legal(H):
                action = 'swap'
            else:
                action = next((x for x in (A,D) if legal(x) and
                               energy >= skills[x]['energy'] + skills[H]['energy']), W)
        else:
            raise ValueError(mode)
        if action == 'swap':
            duration = round((.5 + hitch)*100)
            swaps += 1
        else:
            s = skills[action]
            assert s['class'] == skills[role]['class'] and legal(action)
            duration = round(s['time']*100)
            ready[action] = now + round(s['cooldown']*100)
            energy -= s['energy']
            spent += s['energy']
        end = now + duration
        assert end > now and energy >= 0
        # Incoming before completion on ties. No resurrection by a late Heal.
        # Charge replaces normal attacks. Resume ordinary cadence after resolution.
        while min(hit,charge+300) <= min(end,9000):
            if charge <= hit:
                hit = charge+300
                if hit > min(end,9000):
                    break
                raw = 200
                charge += 1500
            else:
                raw = B['attack']
            damage = raw * pressure * K/(K+S['def'])
            absorb = min(shield,damage) if hit < expiry else 0
            shield -= absorb
            saved += absorb
            hp -= damage-absorb
            if hp <= 0:
                return 'loss',hit/100,round(enemy),first_break,swaps,round(saved),spent
            hit += interval
        if end > 9000:
            break
        now = end
        energy = min(S['energy'],energy+regen*duration/100)
        if action == 'swap':
            role = C if role == W else W
        elif action == H:
            heal = min(S['health']-hp,s['healCoefficient']*S['matk']*matk)
            saved += heal
            hp += heal
        elif action == P:
            shield, expiry = s['shieldCoefficient']*S['matk']*matk,now+round(s['duration']*100)
        else:
            physical = s['stat']=='atk'
            defense = B['def' if physical else 'mdef']
            coeff = sum(s['coefficients']) if 'coefficients' in s else s['coefficient']
            enemy -= coeff*S[s['stat']]*(atk if physical else matk)*K/(K+defense)
            units = s['breakUnits']
            armor -= sum(units) if isinstance(units,list) else units
            window = now//1500
            if aim and window and now%1500 < 300 and window not in aimed:
                if not temporary:
                    armor -= 20
                aimed.add(window)
            threshold = 20 if temporary and window in aimed and now%1500 < 300 else 0
            if armor <= threshold and not first_break:
                first_break = now/100
                if pattern == "recovery":
                    hit = now+500+interval
                    if charge < now+500:
                        charge += 1500
                elif pattern == "charge" and charge <= now < charge+300:
                    hit = now+500+interval
                    charge += 1500
                elif pattern == "interrupt":
                    hit += interval  # first Break cancels one pending strike
            if enemy <= 0:
                return 'win',now/100,round(hp),first_break,swaps,round(saved),spent
    return 'time',90,round(enemy),first_break,swaps,round(saved),spent


if __name__ == '__main__':
    print('policy pressure outcome sec remainingHP(winner) firstBreak(0=none) swaps sustain Energy')
    for mode in ['core','rush','cycle','reserve']:
        for p in [.5,1,1.25]:
            print(mode,p,*fight(mode,p))
        for stat in ['atk','matk']:
            print(mode,stat,'+20%',*fight(mode,**{stat:1.2}))
        for r in [2,4,6]:
            for delay in [0,.25]:
                pairs = [(fight(mode,p,r,False,delay),fight(mode,p,r,True,delay))
                         for p in [i/100 for i in range(50,151,5)]]
                # Unknown boss response: test whether earlier Break alone changes clear.
                assert all(a[:3] == b[:3] for a,b in pairs)
                print(mode,'regen',r,'delay',delay,'wins/21',sum(a[0]=='win' for a,b in pairs),
                      'earlier/new Break',sum(0<b[3]<(a[3] or 91) for a,b in pairs))

        paired = [(fight(mode,p/100,r,aim,delay,pattern="interrupt")[0],
                   fight(mode,p/100,r,aim,delay)[0])
                  for p in range(50,151,5) for r in [2,4,6]
                  for delay in [0,.25] for aim in (True,False)]
        print(mode, 'one interrupt: gains, regressions of 252',
              sum(x=='win' and y!='win' for x,y in paired),
              sum(x!='win' and y=='win' for x,y in paired))

        for pattern in ('charge','recovery'):
            for temp in [False, True]:
                pairs = [(fight(mode,p/100,r,False,d,pattern=pattern),
                          fight(mode,p/100,r,True,d,pattern=pattern,temporary=temp))
                         for r in (2,4,6) for d in (0,.25) for p in range(50,151,5)]
                print(mode, pattern,'temporary',temp,'grid',sum(a[0]=='win' for a,b in pairs),
                      sum(b[0]=='win' for a,b in pairs),
                      sum(a[0]!='win' and b[0]=='win' for a,b in pairs),
                      sum(a[0]=='win' and b[0]!='win' for a,b in pairs))
    for temp,aim in [(False,False),(False,True),(True,True)]:
        print('phase test',temp,aim,fight('rush',.65,aim=aim,pattern='charge',temporary=temp))

    # Paired practice-room cases in engagement.md, holding pressure and gear fixed.
    for regen in (2, 6):
        for policy in ('cycle', 'reserve'):
            print('practice', regen, policy,
                  fight(policy, regen=regen, pattern='recovery', temporary=True)[:3])
