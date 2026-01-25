---
id: orthogonal-matching-pursuit
title: Orthogonal Matching Pursuit (OMP)
category: regression
description: 貪欲法でスパース解を求める回帰。高速に重要特徴を選択。
image: https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1080&q=80
difficulty: 上級
readTime: 8分
relatedArticles:
  - linear-regression
  - lasso
  - least-angle-regression
---

OMP は貪欲に特徴を追加し、選択済み特徴に直交化して係数を推定します。高速かつ解釈しやすいスパース回帰です。

```theory
初期化 $r^{(0)}=y,\ S^{(0)}=\emptyset$。反復 $t=0,1,\dots$ で
$$
j^* = \operatorname{argmax}_{j\notin S^{(t)}}\; |x_j^{\top} r^{(t)}|,\qquad S^{(t+1)}=S^{(t)}\cup\{j^*\}
$$
係数は部分最小二乗
$$
\beta_{S^{(t+1)}} = \operatorname*{argmin}_{\gamma}\; \lVert y - X_{S^{(t+1)}}\gamma\rVert_2^2 = (X_{S}^{\top}X_{S})^{-1}X_{S}^{\top}y
$$
で更新し、残差 $r^{(t+1)}=y-X\beta$。所定の非ゼロ数や残差しきい値で停止します。$\ell_0$ 制約付き最小二乗の貪欲近似であり、相互干渉の少ない（低コヒーレンス）設計行列で良い復元特性が知られています。
```

```when
- スパース解が欲しい
- 高速な前進選択が必要
```

```advantages
- 計算効率が高い
- 解釈しやすい
```

```disadvantages
- 貪欲法ゆえに最適とは限らない
```

```params
- name: n_nonzero_coefs
  description: 非ゼロ係数の上限
  default: 'None'
```

```code-example
from sklearn.linear_model import OrthogonalMatchingPursuit
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=200, n_features=100, n_informative=10, noise=10.0, random_state=0)
model = OrthogonalMatchingPursuit(n_nonzero_coefs=10).fit(X, y)
print((model.coef_ != 0).sum())
```

```practical-example title="重要特徴選択" description="OMPで情報のある特徴を抽出">
from sklearn.linear_model import OrthogonalMatchingPursuit
model = OrthogonalMatchingPursuit(n_nonzero_coefs=12).fit(X, y)
print('selected:', (model.coef_ != 0).sum())
```

```tips
- スケーリングを行い、ノイズを抑える
```
