---
title: '거시 기출문제 풀이'
excerpt: '수직 LM과 통화 중립성, 먼델–플레밍 고정환율에서의 재정확장, 유동성 함정, 총공급곡선과 필립스곡선 — 서술·계산형 4문항 풀이'
date: '2026-12-09'
category: study
---

단기·장기 거시모형을 다루는 서술·계산형 기출 4문항의 풀이다. IS-LM, 먼델–플레밍 개방경제, 유동성 함정, 총공급–필립스곡선을 차례로 다룬다. 문항 번호는 원 문제를 그대로 따랐고, "그림으로 그리라"고 한 부분은 다이어그램을 함께 실었다.

## 1. 수직 LM과 통화량 증가

> **문제.** 어떤 폐쇄경제의 중앙은행이 통화량을 갑자기 증가시킨다고 하자. 한편 이 경제의 사람들의 화폐에 대한 수요는 이자율과 무관하며 소득에 의해서만 영향을 받는다고 하자. 즉 $M/P = L(Y)$로 주어진다.
>
> **(a)** 이 경제의 단기 균형에는 어떤 변화가 발생할지 IS-LM 모형을 이용하여 답하시오 (이자율과 GDP의 변화만 간단히 설명).
>
> **(b)** 중앙은행이 통화량을 증가시키기 전 이 경제는 잠재 GDP 수준에 있었다고 하자. 이제 경제가 (a)의 단기균형에서 장기균형으로 돌아가는 과정에서 이자율과 GDP가 어떻게 변화하는가를 IS-LM 모형을 이용하여 간단히 설명하시오.

화폐수요가 이자율과 무관하므로, 화폐시장 균형 $M/P = L(Y)$는 이자율과 상관없이 소득 $Y$ 하나를 못박는다. 따라서 **LM 곡선은 수직**이다.

**(a) 단기 균형의 변화.** 단기에는 물가 $P$가 경직적이다. 중앙은행이 $M$을 늘리면 실질통화잔고 $M/P$가 커지고, 수직 LM이 **오른쪽으로 이동**한다. 우하향하는 IS 곡선을 따라 새 균형으로 가면 **GDP는 증가하고 이자율은 하락한다** ($Y\uparrow,\ r\downarrow$).

**(b) 장기 균형으로의 복귀.** 통화량 증가 전 경제는 잠재 GDP에 있었으므로, (a)의 단기균형에서는 산출이 잠재 GDP를 웃돈다. 이 초과수요가 물가를 끌어올린다. $P$가 오르면 $M/P$가 다시 줄어 **수직 LM이 왼쪽으로 되돌아간다**. 그 과정에서 **GDP는 감소해 잠재 GDP로 복귀하고 이자율은 다시 상승한다** ($Y\downarrow,\ r\uparrow$). 결국 장기에는 산출과 실질이자율 모두 원래 수준으로 돌아가고 물가만 높아진다 — 화폐의 장기 중립성이다.

<svg viewBox="0 0 400 290" role="img" aria-label="수직 LM의 이동과 장기 복귀" style="width:100%;max-width:430px;display:block;margin:1rem auto;border:1px solid #ececec;border-radius:10px;background:#ffffff;font-family:system-ui,-apple-system,sans-serif;">
  <line x1="60" y1="250" x2="378" y2="250" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="250" x2="60" y2="26" stroke="#334155" stroke-width="1.5"/>
  <polygon points="380,250 371,246 371,254" fill="#334155"/>
  <polygon points="60,24 56,33 64,33" fill="#334155"/>
  <text x="54" y="20" font-size="11" fill="#334155" text-anchor="end">이자율 r</text>
  <text x="374" y="267" font-size="11" fill="#334155" text-anchor="end">소득 Y</text>
  <line x1="90" y1="75" x2="350" y2="215" stroke="#dc2626" stroke-width="2"/>
  <text x="352" y="218" font-size="11" fill="#dc2626">IS</text>
  <line x1="175" y1="55" x2="175" y2="250" stroke="#2563eb" stroke-width="2"/>
  <text x="150" y="50" font-size="10.5" fill="#2563eb" text-anchor="middle">LM₁(장기)</text>
  <line x1="255" y1="55" x2="255" y2="250" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="283" y="50" font-size="10.5" fill="#60a5fa" text-anchor="middle">LM₂(단기)</text>
  <circle cx="175" cy="121" r="3.8" fill="#111111"/>
  <text x="167" y="117" font-size="11" fill="#111111" text-anchor="end">E₁</text>
  <circle cx="255" cy="164" r="3.8" fill="#111111"/>
  <text x="261" y="161" font-size="11" fill="#111111">E₂</text>
  <line x1="196" y1="90" x2="238" y2="90" stroke="#16a34a" stroke-width="1.4"/>
  <polygon points="240,90 233,87 233,93" fill="#16a34a"/>
  <text x="217" y="83" font-size="9" fill="#15803d" text-anchor="middle">통화량↑(단기)</text>
  <line x1="238" y1="235" x2="196" y2="235" stroke="#94a3b8" stroke-width="1.4"/>
  <polygon points="194,235 201,232 201,238" fill="#94a3b8"/>
  <text x="217" y="246" font-size="9" fill="#64748b" text-anchor="middle">장기 복귀</text>
</svg>

## 2. 먼델–플레밍 모형 (고정환율에서의 재정확장)

> **문제.** (먼델–플레밍 모형) 어떤 소규모 개방경제의 민간소비는 $C = 200 + 0.5(Y-T)$, 투자는 $I = 1000 - 100r$, 순수출은 $NX = 400 - e$, 실질화폐잔고에 대한 수요는 $M/P = 0.5Y - 100r$로 주어진다고 하자.
>
> **(a)** 만일 조세 $T=200$, 정부지출 $G=300$, 이자율 $r=3$, 실질화폐잔고 $M/P=200$이라면 이 경제의 $Y$와 $e$의 균형값은?
>
> **(b)** 이 경제가 현재 명목환율을 (a)에서 얻어진 $e$의 균형값에서 일정하게 유지하는 고정환율제를 채택하고 있다고 하자. 갑자기 정부지출 $G$가 450으로 증가할 경우 $M/P=200$은 얼마가 되어야 할까?
>
> **(c)** 이 경제의 공급곡선이 $Y = \bar{Y} + \alpha(P - P^e)$로 주어진다고 하자 ($\alpha > 0$). (b)의 정책은 단기적으로 이 경제의 $Y$와 $P$ 각각에 어떤 영향(증가 혹은 감소)을 미칠까?

소규모 개방경제에서 이자율은 세계이자율에 묶인다($r = r^{\ast}$). 여기서는 $r = 3$으로 주어진다.

**(a) $T=200,\ G=300,\ r=3,\ M/P=200$일 때 균형 $Y$와 $e$.**

먼저 화폐시장(LM\*)이 소득을 결정한다.

$$\frac{M}{P} = 0.5Y - 100r \;\Rightarrow\; 200 = 0.5Y - 100(3) \;\Rightarrow\; 0.5Y = 500 \;\Rightarrow\; Y = 1000$$

다음 재화시장(IS\*) $Y = C + I + G + NX$에 대입한다.

$$Y = [200 + 0.5(Y-200)] + [1000 - 100(3)] + 300 + (400 - e) = 0.5Y + 1500 - e$$
$$\Rightarrow\; 0.5Y = 1500 - e \;\Rightarrow\; Y = 3000 - 2e$$

$Y = 1000$을 넣으면 $1000 = 3000 - 2e \Rightarrow e = 1000$. 따라서 **$Y = 1000,\ e = 1000$**.

**(b) 환율을 $e=1000$에 고정한 상태에서 $G$가 450으로 증가하면 $M/P$는 얼마가 되어야 하는가?**

고정환율제에서는 중앙은행이 환율을 지키기 위해 통화량을 내생적으로 조정한다. $e$가 1000으로 고정된 채 $G=450$이면 재화시장은

$$Y = [200 + 0.5(Y-200)] + 700 + 450 + (400 - 1000) = 0.5Y + 650 \;\Rightarrow\; Y = 1300$$

이 소득을 화폐시장이 받쳐주려면

$$\frac{M}{P} = 0.5Y - 100r = 0.5(1300) - 100(3) = 650 - 300 = 350$$

즉 **$M/P$는 200에서 350으로 늘어나야 한다.** 고정환율에서는 재정확장이 환율 하락(절상) 압력을 낳는데, 중앙은행이 이를 막으려 통화량을 늘리므로(LM\* 우측 이동) 재정정책이 산출에 그대로 효과를 낸다($Y:1000 \to 1300$).

<svg viewBox="0 0 400 290" role="img" aria-label="고정환율에서의 재정확장: IS*와 LM*의 동시 이동" style="width:100%;max-width:430px;display:block;margin:1rem auto;border:1px solid #ececec;border-radius:10px;background:#ffffff;font-family:system-ui,-apple-system,sans-serif;">
  <line x1="60" y1="250" x2="378" y2="250" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="250" x2="60" y2="26" stroke="#334155" stroke-width="1.5"/>
  <polygon points="380,250 371,246 371,254" fill="#334155"/>
  <polygon points="60,24 56,33 64,33" fill="#334155"/>
  <text x="54" y="20" font-size="11" fill="#334155" text-anchor="end">환율 e</text>
  <text x="374" y="267" font-size="11" fill="#334155" text-anchor="end">소득 Y</text>
  <line x1="60" y1="150" x2="340" y2="150" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>
  <text x="44" y="154" font-size="10.5" fill="#64748b">e*</text>
  <line x1="100" y1="80" x2="250" y2="225" stroke="#dc2626" stroke-width="2"/>
  <text x="96" y="76" font-size="10.5" fill="#dc2626">IS*₁</text>
  <line x1="180" y1="80" x2="330" y2="225" stroke="#f87171" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="332" y="86" font-size="10.5" fill="#f87171">IS*₂</text>
  <line x1="175" y1="55" x2="175" y2="250" stroke="#2563eb" stroke-width="2"/>
  <text x="150" y="50" font-size="10.5" fill="#2563eb" text-anchor="middle">LM*₁</text>
  <line x1="255" y1="55" x2="255" y2="250" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="280" y="50" font-size="10.5" fill="#60a5fa" text-anchor="middle">LM*₂</text>
  <circle cx="175" cy="150" r="3.8" fill="#111111"/>
  <text x="168" y="145" font-size="11" fill="#111111" text-anchor="end">A</text>
  <circle cx="255" cy="150" r="3.8" fill="#111111"/>
  <text x="261" y="145" font-size="11" fill="#111111">B</text>
  <text x="215" y="243" font-size="9" fill="#15803d" text-anchor="middle">G↑, M/P↑ → Y 증가 (e 고정)</text>
</svg>

**(c) 공급곡선이 $Y = \bar{Y} + \alpha(P - P^e)$ ($\alpha > 0$)일 때, (b)의 정책이 단기적으로 $Y$와 $P$에 미치는 영향.**

(b)의 정책(고정환율하 재정확장 + 이를 뒷받침하는 통화 확대)은 총수요를 크게 오른쪽으로 민다. 우상향하는 단기 총공급곡선 $Y = \bar{Y} + \alpha(P - P^e)$ 위에서 총수요가 늘어나면 **$Y$도 증가하고 $P$도 상승**한다. (물가 상승으로 산출 증가분은 물가 고정 때의 $Y=1300$보다는 다소 작아진다.)

## 3. 유동성 함정

> **문제.** 어떤 경제가 현재 명목이자율이 0인 유동성함정 상태에 있다.
>
> **(a)** 이 경제의 LM 곡선을 그림으로 그리시오.
>
> **(b)** 이 경제의 중앙은행이 통화량의 공급을 늘리면 명목이자율은 어떻게 되는가?
>
> **(c)** 이 경제의 중앙은행이 명목이자율을 높이기 위해서 어떻게 할 수 있는가?

**(a) LM 곡선.** 명목이자율이 0까지 내려가면 화폐수요가 무한히 탄력적이 되어(사람들이 0의 이자율에서 화폐를 얼마든지 보유) **LM 곡선은 $r=0$에서 수평**이 된다. 소득이 충분히 커지면 다시 우상향한다.

<svg viewBox="0 0 400 290" role="img" aria-label="유동성 함정에서 수평인 LM 곡선" style="width:100%;max-width:430px;display:block;margin:1rem auto;border:1px solid #ececec;border-radius:10px;background:#ffffff;font-family:system-ui,-apple-system,sans-serif;">
  <line x1="60" y1="250" x2="378" y2="250" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="250" x2="60" y2="26" stroke="#334155" stroke-width="1.5"/>
  <polygon points="380,250 371,246 371,254" fill="#334155"/>
  <polygon points="60,24 56,33 64,33" fill="#334155"/>
  <text x="54" y="20" font-size="11" fill="#334155" text-anchor="end">명목이자율 i</text>
  <text x="374" y="267" font-size="11" fill="#334155" text-anchor="end">소득 Y</text>
  <path d="M 90,230 L 270,230 C 300,230 320,160 345,80" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="120" y="222" font-size="10.5" fill="#2563eb">LM (수평, i=0)</text>
  <line x1="110" y1="150" x2="300" y2="250" stroke="#dc2626" stroke-width="2"/>
  <text x="300" y="243" font-size="11" fill="#dc2626" text-anchor="end">IS</text>
  <line x1="60" y1="230" x2="90" y2="230" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="52" y="234" font-size="10.5" fill="#64748b" text-anchor="end">0</text>
  <circle cx="262" cy="230" r="3.6" fill="#111111"/>
  <text x="262" y="221" font-size="11" fill="#111111" text-anchor="middle">E</text>
</svg>

**(b) 통화량을 늘리면 명목이자율은?** LM의 수평 구간에서는 통화량을 늘려도 **명목이자율이 그대로 0에 머문다**(LM이 오른쪽으로 이동해도 교점의 이자율은 0). 즉 전통적 공개시장조작은 이자율을 더 내릴 수 없어 무력하다.

**(c) 명목이자율을 높이는 방법.** 피셔 방정식 $i = r + \pi^e$에서 명목이자율은 실질이자율과 기대인플레이션의 합이다. 따라서 **기대인플레이션 $\pi^e$을 높이면 명목이자율이 상승**한다. 중앙은행은 미래의 통화 확대·더 높은 인플레이션 목표를 신뢰할 수 있게 약속함으로써 기대인플레이션을 끌어올릴 수 있다(동시에 실질이자율 $r = i - \pi^e$을 낮춰 경기를 부양한다).

## 4. 총공급곡선과 필립스곡선

> **문제.** 중앙은행이 통화량을 증가시키기 전 이 경제는 잠재 GDP 수준에 있었다고 하자.
>
> **(a)** 통화량이 갑자기 증가한 이후 이 경제가 새로운 단기균형에서 장기균형으로 돌아가는 과정에서 총공급곡선은 어떻게 이동할까?
>
> **(b)** (a)에서 설명한 총공급곡선의 이동은 필립스곡선에는 어떤 영향을 미칠까? 총공급곡선과 필립스곡선의 관계를 이용하여 그림으로 설명하시오.

**(a) 총공급곡선의 이동.** 통화량 증가는 총수요를 오른쪽으로 밀어, 단기에는 산출이 잠재 GDP를 웃돌고 물가가 오른다. 시간이 지나면 사람들의 기대물가가 상향 조정되어 **단기 총공급곡선(SRAS)이 위쪽(왼쪽)으로 이동**한다. 이 이동은 산출이 잠재 GDP로 되돌아갈 때까지 계속되며, 결국 물가만 더 높아진 장기 균형에 도달한다.

**(b) 필립스곡선에 미치는 영향.** 총공급곡선과 필립스곡선은 동전의 양면이다. SRAS $Y = \bar{Y} + \alpha(P - P^e)$는 기대부가 필립스곡선 $\pi = \pi^e - \beta(u - u_n)$과 대응한다. SRAS를 위로 이동시킨 원인(기대물가·기대인플레이션 상승)은 그대로 **단기 필립스곡선을 위쪽으로 이동**시킨다. 그 결과 경제는 자연실업률 $u_n$으로 되돌아가되 더 높은 인플레이션 수준에 놓인다.

<svg viewBox="0 0 400 290" role="img" aria-label="기대인플레이션 상승에 따른 단기 필립스곡선의 상방 이동" style="width:100%;max-width:430px;display:block;margin:1rem auto;border:1px solid #ececec;border-radius:10px;background:#ffffff;font-family:system-ui,-apple-system,sans-serif;">
  <line x1="60" y1="250" x2="378" y2="250" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="250" x2="60" y2="26" stroke="#334155" stroke-width="1.5"/>
  <polygon points="380,250 371,246 371,254" fill="#334155"/>
  <polygon points="60,24 56,33 64,33" fill="#334155"/>
  <text x="54" y="20" font-size="11" fill="#334155" text-anchor="end">인플레이션 π</text>
  <text x="374" y="267" font-size="11" fill="#334155" text-anchor="end">실업률 u</text>
  <line x1="205" y1="50" x2="205" y2="250" stroke="#334155" stroke-width="1.8"/>
  <text x="205" y="44" font-size="10.5" fill="#334155" text-anchor="middle">LRPC</text>
  <line x1="110" y1="130" x2="300" y2="220" stroke="#2563eb" stroke-width="2"/>
  <text x="304" y="221" font-size="10.5" fill="#2563eb">SRPC₁</text>
  <line x1="110" y1="97" x2="300" y2="187" stroke="#60a5fa" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="304" y="186" font-size="10.5" fill="#60a5fa">SRPC₂</text>
  <circle cx="205" cy="175" r="3.6" fill="#111111"/>
  <text x="213" y="179" font-size="11" fill="#111111">A</text>
  <circle cx="160" cy="154" r="3.6" fill="#111111"/>
  <text x="152" y="151" font-size="11" fill="#111111" text-anchor="end">B</text>
  <circle cx="205" cy="142" r="3.6" fill="#111111"/>
  <text x="213" y="139" font-size="11" fill="#111111">C</text>
  <text x="205" y="267" font-size="10" fill="#334155" text-anchor="middle">uₙ</text>
</svg>

단기에는 A→B로 실업률이 자연율 아래로 내려가며 인플레이션이 오르고(총수요 확대), 장기에는 기대인플레이션 상승으로 단기 필립스곡선이 SRPC₁→SRPC₂로 올라가 B→C, 즉 실업률은 자연율 $u_n$으로 복귀하되 인플레이션은 더 높은 수준에 머문다.
