---
id: lars-lasso
title: LARS Lasso
category: regression
description: LARS アルゴリズムで Lasso 解を効率に近似。
image: https://images.unsplash.com/photo-1509512693934-195e6d7aa2b2?auto=format&fit=crop&w=1080&q=80
difficulty: 上級
readTime: 10分
relatedArticles:
  - least-angle-regression
  - lasso
---

LARS Lasso は LARS を用いて Lasso の経路を効率的に辿ります。大規模・高次元で有効です。

```theory
LARS を基盤に、係数が 0 になる交点で変数をドロップすることで Lasso の KKT を満たす経路を辿ります。Lasso の目的
$$
\min_{\beta}\; \tfrac{1}{2n}\lVert y-X\beta\rVert_2^2 + \lambda\lVert\beta\rVert_1
$$
に対し、正則化経路 $\beta(\lambda)$ は折れ線で、折点は活性集合の変化点に一致します。LARS-Lasso はこれを解析的ステップで追跡し、全経路を $\mathcal{O}(p^2\min\{n,p\})$ 程度で計算します。
```

```when
- 高次元・大規模データ
```

```advantages
- Lasso 解の効率的近似
```

```disadvantages
- 実務では他の正則化法が安定な場合も
```

```params
- name: alpha
  description: 正則化強度
  default: '1.0'
```

```code-example
from sklearn.linear_model import LassoLars
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=300, n_features=200, n_informative=10, noise=10.0, random_state=0)
model = LassoLars(alpha=0.1).fit(X, y)
print(model.score(X, y))
```

```practical-example title="高次元の効率学習" description="Lasso を高速に">
from sklearn.linear_model import LassoLars
model = LassoLars(alpha=0.05).fit(X, y)
print(model.coef_[:5])
```

```tips
- スケーリングしてから学習
```
