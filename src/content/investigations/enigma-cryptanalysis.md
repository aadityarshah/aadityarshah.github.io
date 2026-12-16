---
title: "Reconstructing the Enigma’s rotor wirings"
homepageTitle: "Enigma Cryptanalysis"
question: "What can intercepted Enigma indicators determine about the rotor wirings, and what can they never determine?"
summary: "Rejewski recovered one Enigma rotor up to a twist and left the rest as brief remarks. With Jonah Weinbaum, I have formalised a complete procedure for the remaining rotors, twists, turnover notches and reflector, and proved exactly where two months of intercepts run out."
homepageSummary: "A complete, formalised reconstruction of the Enigma I wirings from intercepted indicators, and a proof that two months of data always leave 26 machines that cannot be told apart."
status: "continuing"
category: "Research"
context: "SRIP 2026 · IIT Gandhinagar"
homepageFeatured: true
startDate: 2026-05-07
lastUpdated: 2026-12-11
modes: ["Formalizing", "Proving", "Simulating", "Writing"]
relatedQuestions: ["hidden-structure-in-cryptography"]
featuredOrder: 1
cover:
  src: "/assets/enigma.avif"
  alt: "An Enigma machine with mechanical rotors and keys"
evidence:
  - label: "Rotor wiring working draft"
    url: "/enigma/determining-rotor-wirings.pdf"
  - label: "SRIP report"
    url: "https://aadityarshah.github.io/srip-2026/srip_2026_report.pdf"
  - label: "SRIP research repository"
    url: "https://github.com/aadityarshah/srip-2026"
  - label: "Field report"
    url: "/posts/srip-experience/"
milestones:
  - date: 2026-05-07
    label: "Started"
    summary: "Began modelling Enigma through permutations and group theory."
  - date: 2026-06-30
    dateLabel: "Late June–early July 2026"
    label: "Reconstruction procedures"
    summary: "Derived the dual-triplet equations and explored middle-rotor turnovers as an additional constraint on the remaining wiring."
  - date: 2026-07-09
    label: "SRIP ended"
    summary: "The formal internship period ended. The cryptanalysis work continues as a project."
  - date: 2026-07-31
    dateLabel: "Late July 2026"
    label: "Spin identified"
    summary: "Jonah Weinbaum spotted an extra factor from the middle rotor's unresolved twist. The candidate count in the tested setup grew from 26 to 676."
  - date: 2026-12-11
    label: "Full recovery methods"
    summary: "Returned to the problem and, with Jonah Weinbaum, formalised it fully, worked out recovery methods for all three cases and proved that two months always leave at least 26 indistinguishable machines. Written up as a working draft."
currentBelief: "Two months of indicator data can never single out the Enigma's wiring. In every rotor-order case, at least 26 different machines reproduce every intercept exactly. A third rotor order removes the ambiguity, and the Enigma manual's test message is the most likely source of one for Rejewski."
evidenceSummary: "The working draft gives a recovery procedure for each of the three rotor-order cases. It adds a turnover-based method for the middle rotor that succeeded in virtually every simulation of the middle-rotor-fixed case, where the earlier method succeeds about 60% of the time. It also proves the 26-machine lower bound. A brute-force check with the real Enigma I wirings finds exactly 26."
changedMind: "The spin I found in July was not a gap in a particular method. It is one face of a symmetry of the machine: shift the middle rotor's twist, compensate in the left rotor, and every intercept stays the same. No cleverer use of the same two months could have removed it."
openQuestions:
  - "How often does each method find the day configurations it needs in a real month? A combinatorial success-rate analysis would compare all the published procedures."
  - "Which of these procedures were feasible by hand in 1932, as Rejewski would have needed?"
nextExperiment: "Add fully worked examples for each new method, and build the simulation suite that measures their success rates across all rotor orders."
---

## The question

In December 1932, Marian Rejewski recovered the internal wiring of the military Enigma from intercepted messages, using permutation theory. His [own account](https://doi.org/10.1109/MAHC.1981.10033) describes in detail how he found the **rightmost rotor**, and only up to an unknown rotation, its *twist*. The remaining rotors, their twists, the turnover notches and the reflector appear only as brief remarks.

Later reconstructions filled in parts of the gap. [Lawrence's procedure](https://doi.org/10.1080/0161-110491892836) assumes the twists are already known. [Vázquez and Jiménez–Seral](https://doi.org/10.1080/01611194.2016.1257522) gave the first systematic treatment across all rotor orders, but some of their steps are probabilistic and succeed only about 60% of the time in one of the cases.

This investigation asks the question underneath all of these: **given exactly the data Rejewski had, what can be recovered, by which procedure, and what can no procedure recover?**

The full answer is in the [working draft](/enigma/determining-rotor-wirings.pdf), written with Jonah Weinbaum. The short version:

1. Every rotor, the reflector and the notches can be recovered **up to a single shared shift**.
2. That last shift is a genuine symmetry of the data, so **two months can never determine it**.
3. A third rotor order breaks the symmetry. The manual's test message is the most likely place Rejewski got one.

## The machine as permutations

Treat the 26 letters as a set and every component as a permutation of it: plugboard $S$, right, middle and left rotors $N$, $M$, $L$, and reflector $R$. Let $P$ be the one-step shift $A \to B \to \cdots \to Z \to A$. With absolute rotor settings $(z, y, x)$ for the left, middle and right rotors, pressing a key enciphers with

$$
\pi = S^{-1}P^{-x}N^{-1}P^{x}\,P^{-y}M^{-1}P^{y}\,P^{-z}L^{-1}P^{z}\;R\;P^{-z}LP^{z}\,P^{-y}MP^{y}\,P^{-x}NP^{x}\,S .
$$

Operators chose a three-letter message key and enciphered it twice, so each intercepted six-letter indicator links letters $i$ and $i+3$. As [Rejewski showed](https://doi.org/10.4064/am-16-4-543-559), collecting these over a day gives six known involutions $A_1, \ldots, A_6$, the machine's action at each indicator position.

### Twist

The ambiguity that runs through the whole problem comes from relations of the form

$$
\kappa = U^{-1}PU,
$$

with $\kappa$ known and the wiring $U$ unknown. Only powers of $P$ commute with $P$, so if $U_0$ is one solution, the complete solution set is

$$
\Sigma_U = \{\,P^{t}U_0 : t = 0, 1, \ldots, 25\,\}.
$$

The number $t$ is the rotor's **twist**. Recovering $\Sigma_U$ means knowing the wiring *up to twist*: its shape, but not its rotational alignment.

<enigma-twist></enigma-twist>

## What Rejewski's method gives

On a day with no turnover during the indicator, peel the known plugboard and right-rotor shift off each involution:

$$
X_i := P^{x+i}SA_iS^{-1}P^{-(x+i)}.
$$

Consecutive products are then conjugate by one fixed permutation:

$$
X_{i+2}X_{i+1} = (N^{-1}PN)\,(X_{i+1}X_i)\,(N^{-1}PN)^{-1}.
$$

Two such equations determine $\kappa = N^{-1}PN$, and hence $\Sigma_N$: the rightmost rotor up to twist.

Rejewski [had day keys](https://doi.org/10.1109/MAHC.1981.10033) for September and October 1932. The rotor order changed between quarters, and the two months had different rotors on the right. So he could find **two of the three rotors up to twist**.

## The problem, stated precisely

The [working draft](/enigma/determining-rotor-wirings.pdf) fixes what is assumed known: the day keys, the involutions $A_i$ for every day of both months, and $\Sigma_U$ for the two rotors that sat on the right. Pick representatives and write

$$
N = P^{r}N_0,\qquad M = P^{s}M_0,\qquad L = P^{t}L_0 .
$$

What remains is to find the third rotor's $\Sigma_U$, the twists $r, s, t$, the reflector $R$, and the turnover notches $(n_L, n_M, n_N)$.

### Twelve pairs of rotor orders, three cases

Fix September's order as $(L, M, N)$. October must put a different rotor on the right, which leaves four possibilities. Two of them are cyclic shifts of each other, and a method for one works for the other with the months swapped. Three cases remain:

| Case | October order | What stays put |
| --- | --- | --- |
| No rotor fixed | $(N, L, M)$ | nothing |
| Middle rotor fixed | $(N, M, L)$ | $M$ in the middle |
| Left rotor fixed | $(L, N, M)$ | $L$ on the left |

## The recovery toolkit

The working draft builds four methods. Each one turns a choice of days into a conjugacy equation, the same trick Rejewski used for the right rotor.

### 1. Turnover notches

On days without a turnover, $X_{j+1} = \kappa X_j \kappa^{-1}$ with $\kappa = N^{-1}PN$. A turnover moves the middle rotor and breaks the relation. With $\kappa$ already known from Rejewski's step, the first $n$ at which

$$
X_{n+1} \neq \kappa X_n \kappa^{-1}
$$

locates the turnover, giving the right rotor's notch $n_N = g_N + n \pmod{26}$ from the ground setting $g_N$. A second break on the same day signals double stepping and gives $n_M$. Knowing the notches gives the true rotor settings for every indicator letter.

### 2. Right twist recovery

With $N$ and $M$ known up to twist, peel everything known from a day's first-letter involution. Try each candidate twist $r$:

$$
B(r) = P^{-s}L^{-1}P^{z}RP^{-z}LP^{s}.
$$

For the correct $r$, the right-hand side depends on the day only through the left setting $z$. So two days with the same $z$ and different middle settings must satisfy $B_2(r) = B_1(r)$, and in simulation only the true $r$ does. A month has about 30 days and $z$ takes 26 values, so by the pigeonhole principle such a pair almost always exists. When it does not, triplets with $z$-settings in arithmetic progression give a weaker cycle-structure test, which several triplets together make decisive.

<enigma-right-twist></enigma-right-twist>

### 3. Middle rotor recovery from turnovers (new)

The middle-rotor-fixed case is where earlier methods struggle. The new idea mirrors Rejewski's, but uses the **middle** rotor's stepping. Peel off the right rotor, and compare the involution just before a middle-rotor turnover with the one at the turnover. They are conjugate by

$$
\chi = P^{-r}M^{-1}PMP^{r} = {M^\ast}^{-1}PM^\ast,\qquad M^\ast = MP^{r}.
$$

Three days with a turnover inside the indicator give two equations for $\chi$, and so $M^\ast$ up to twist. Its twist is then fixed by requiring the peeled-off reflector to agree on two days with different left settings. In simulation this succeeds in virtually every case, compared with about 60% for the earlier method.

### 4. Left rotor recovery

With $N$ exact and $M$ known up to twist, take three pairs of days whose left settings differ by the same $d$, with $\gcd(d, 26) = 1$. Each pair satisfies $B_{2j} = \kappa B_{2j-1}\kappa^{-1}$. Multiplying pairs gives

$$
B_4B_2 = \kappa\,(B_3B_1)\,\kappa^{-1},\qquad B_6B_4 = \kappa\,(B_5B_3)\,\kappa^{-1},\qquad \kappa = {L^\ast}^{-1}P^{d}L^\ast,
$$

where $L^\ast = LP^{s}$. This recovers the left rotor, but only together with the middle rotor's unknown twist $s$. That coupling is the *spin* I ran into in July.

## Putting it together

Each case chains these methods in a different order.

| Case | Recovered exactly | Left over |
| --- | --- | --- |
| No rotor fixed | $N$, $R$ | $M = P^{k}M_0$ and $L = L^\ast P^{-k}$ for unknown $k$ |
| Middle rotor fixed | the offset between the twists of $N$ and $L$ | one shared twist across $N$, $M$, $L$, $R$ |
| Left rotor fixed | $N$, $M$ | $L$'s twist, absorbed by $R$ |

Every case ends in the same place: **26 complete machines**, one for each value of a single leftover shift.

## Two months are never enough

The leftover shift is not a weakness of the methods. [Marks](https://doi.org/10.1080/01611194.2014.915263) observed that data from two rotor orders cannot fix the wirings, and this is why. For a single rotor order, replace the wirings by

$$
N \to P^{a}N,\quad M \to P^{b}MP^{-a},\quad L \to P^{-c}LP^{-b},\quad R \to P^{-c}RP^{c}.
$$

Substituted into the enciphering equation, every inserted power of $P$ cancels against its neighbour, so $\pi$ is unchanged on every day and at every setting. One month therefore allows at least $26^3 = 17{,}576$ different machines.

<enigma-symmetry></enigma-symmetry>

A second month uses the same physical rotors in another order, and most of these relabellings break there. In each of the three cases, though, a one-parameter family survives both months:

| Case | Relabelling that fools both months |
| --- | --- |
| No rotor fixed | $M \to P^{k}M,\ L \to LP^{-k}$ |
| Middle rotor fixed | $N \to P^{k}N,\ M \to MP^{-k},\ L \to P^{k}L,\ R \to P^{k}RP^{-k}$ |
| Left rotor fixed | $L \to P^{-k}L,\ R \to P^{-k}RP^{k}$ |

So two months always leave **at least 26 machines** that produce identical intercepts. With the [real Enigma I wirings](https://www.cryptomuseum.com/crypto/enigma/wiring.htm), a brute-force check over all $26^3$ relabellings finds **exactly 26**. Setting only $b$ in the interactive above walks through the first family.

### Where the third order came from

A third rotor order breaks the remaining symmetry. Take a message whose plaintext and ciphertext are both known, sent under a rotor order different from both months. Encipher the plaintext on each of the 26 candidate machines and keep only those that produce the ciphertext. Usually exactly one survives. In the brute-force check with the real wirings, a third rotor order leaves exactly one.

Rejewski had exactly such a message. The Enigma operating manual included a [worked example](https://cryptocellar.org/enigma/e-message-1930.html) with both its plaintext and ciphertext, under a rotor order different from both months. We conclude that this test message, together with the methods above, is what let him fix the wiring uniquely by hand.

## How the investigation got here

The work began in my first year, during IIT Gandhinagar's Summer Research Internship Program. I was learning permutation group theory while modelling the Enigma. With co-intern Arjun Maneesh Agarwal, I worked on a proof of Rejewski's pairing theorem and built a notebook that reproduced right-rotor recovery from simulated traffic. The [SRIP report](https://aadityarshah.github.io/srip-2026/srip_2026_report.pdf) proposed right-twist recovery and dual-triplet equations for the third rotor.

After SRIP, Jonah Weinbaum pointed out that the middle rotor's unknown twist adds an extra factor to the dual-triplet equations. I confirmed it independently, and the candidate count in the tested setup rose from 26 to 676: 26 middle twists, each with 26 left-rotor candidates.

Returning to the problem in December and formalising it with Jonah resolved that count in two parts. The left rotor's own twist, the second factor of 26, can be recovered from the month in which it sits in the middle. The middle rotor's twist, the first factor, is exactly the symmetry $M \to P^{k}M,\ L \to LP^{-k}$ above, so no method working from two months could remove it. The final count is 26, and that count is provably the floor.
