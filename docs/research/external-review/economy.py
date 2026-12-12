"""Python 3.10+. Exact probability propagation (floating point), no random sampling.
See systems.md for hypotheses. Constants below are test inputs, not a game registry.
"""
from collections import defaultdict
from math import ceil, isclose, sqrt

# Tier counts are completed pulls before the purchase. 39 is the last soft roll.
TIERS = [(0,.01,.10),(50,.02,.12),(150,.04,.14),(300,.07,.17),(500,.10,.20)]
PACKS = [(49,1),(79,2),(149,4),(399,11),(799,23),(1699,50),(4499,135),(9999,306)]


def rate(completed,misses):
    _,base,end = max(t for t in TIERS if t[0] <= completed)
    return 1 if misses == 39 else base+(end-base)*misses/38


def pulls(start=0, slots=1, limit=500):
    # Unconditional mass for total drops, surviving mass for waiting-time quantiles.
    state,alive = {(0,False):1.}, {(0,False):1.}
    expected = target = 0.
    quantiles = {}
    for i in range(1,limit+1):
        full,left = defaultdict(float),defaultdict(float)
        for (miss,owed),mass in state.items():
            a = alive.get((miss,owed),0.)
            p = rate(start+i-1,miss)
            w = 1. if owed else .5
            expected += mass*p
            target += mass*p*w/slots
            for key,weight in [((miss+1,owed),1-p),((0,True),p*(1-w)),
                               ((0,False),p*w)]:
                if not weight:
                    continue
                full[key] += weight*mass
                left[key] += weight*a*(1-1/slots if key==(0,False) else 1)
        state,alive = full,left
        assert isclose(sum(full.values()),1,abs_tol=1e-10) and 0 <= sum(left.values()) <= 1+1e-10
        for q in [.5,.9,.95,.99,1]:
            if q not in quantiles and (sum(left.values())==0 if q==1 else sum(left.values()) <= 1-q):
                quantiles[q] = i
        if i in (40,80,150,300,500):
            yield i,round(expected,3),round(target,3),round(sum(left.values()),6),dict(quantiles)


def minutes(level):
    reward = 2.5+.05*min(level,20)+.10*max(level-20,0)
    return (100+10*level)/(18*reward)


def journey(active,pace=1,cap=8,skip=0,away=.1,return_day=None):
    # Front-loaded play after each daily login. Claim before play, cap once per gap.
    # Passive & skips accrue at the current matched-content equivalent rate, starting L10.
    needs = {L:sum(minutes(k) for k in range(1,L)) for L in (10,20,40,80,199)}
    xp = 0.
    result = {}
    last = None
    for day in range(1,366):
        if return_day and 1<day<return_day:
            continue
        if last and xp >= needs[10]:
            xp += away*(min(cap*60,(day-last)*1440-active)+skip*60)
        last = day
        for level,threshold in needs.items():
            if threshold <= xp+active*pace and level not in result:
                result[level] = (day,round(max(0,threshold-xp)/pace,1))
        xp += active*pace
        if 199 in result:
            return result
    return result


def cost(orbs,first):
    # Unlimited regular packs, first purchase per SKU doubled (enumerate first uses).
    # An optimum with a regular buy never leaves an available same-SKU double unused.
    best = [0]+[10**9]*orbs
    for price,count in PACKS:
        if first:
            for n in range(orbs,0,-1):
                best[n] = min(best[n],price+best[max(0,n-2*count)])
        for n in range(1,orbs+1):
            best[n] = min(best[n],price+best[max(0,n-count)])
    return best[-1]


def guild(active,curve):
    # Compare nine equally weighted upgrades. Normalize costs at each level
    # to one reference day of 25% attendance. No existing guild XP table assumed.
    return [round(sum(1/(min(active,25*l)/(25*l*.25))**curve
                      for l in range(1,end))/(end-1),2) for end in (4,10)]


if __name__ == '__main__':
    assert rate(0,0)==.01 and rate(0,38)==.10 and rate(500,39)==1
    assert isclose(rate(50,0),.02) and isclose(rate(500,38),.20)
    assert list(pulls())[1][-1][1] == 80
    print('start, slots, pulls, E(L), E(chosen), P(no chosen), quantiles')
    for start,slots in [(0,1),(0,3),(500,1)]:
        for row in pulls(start,slots):
            print(start,slots,*row)
    for n in (40,80,125,500):
        print('required',n,'regular/first minimum R$',cost(n,False),cost(n,True))
    print('active minutes from L1:',[round(sum(minutes(k) for k in range(1,L)),2)
                                      for L in (10,20,40,80,199)])
    for name,args in {'brief':(15,.75),'regular':(60,),'assisted':(60,1.35),
                      'return':(60,1,8,0,.1,8),'active':(180,),'optimized':(180,1.35),
                      'extended':(60,1,24),'skip':(60,1,8,2),'combined':(60,1.35,24,2),
                      'half passive':(60,1,8,0,.05),'no passive':(60,1,8,0,0)}.items():
        print(name,journey(*args))
    for active in (5,10,25):
        print('guild core',active,'relative time L4, L10 linear / sqrt',
              guild(active,1),guild(active,.5))
    for p in (0,6,13,15,21):
        scale = 1.5**p
        energy = 82.15*scale
        price = 10+.05*energy
        overflow = max(0,6+p+(9 if p else 0)-12)
        print('P',p,'scale, seconds to fund, proportional, relic max',
              *(round(x,3) for x in (scale,price/4,price/(4*scale),1+.2*overflow)))
    for time in (30,45,60,90):
        print('5000 stages @',time,'s = hours',round(5000*time/3600,2))
    assert ceil(500/10)==50 and max(0,6+21+9-12)==24
