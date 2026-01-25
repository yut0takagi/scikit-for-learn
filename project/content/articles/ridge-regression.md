---
id: ridge-regression
title: Ridge 回帰と分類
category: regression
description: L2 正則化で過学習を抑制。回帰は Ridge、分類は RidgeClassifier。
image: https://images.unsplash.com/photo-1517148815978-75f6acaaf32c?auto=format&fit=crop&w=1080&q=80
difficulty: 初級
readTime: 8分
relatedArticles:
  - linear-regression
  - lasso
  - elastic-net
  - logistic-regression
---

Ridge は L2 正則化により係数を縮小し、過学習を抑えつつ安定した予測を実現します。多重共線性に強く、ベースラインとして有用です。

```theory
Ridge 回帰は二乗誤差に L2 正則化を加えた目的を最小化します。
$$
\min_{\beta}\; \frac{1}{2}\lVert y - X\beta\rVert_2^2 + \frac{\lambda}{2}\lVert\beta\rVert_2^2
$$
閉形式解は
$$
\hat\beta = (X^\top X + \lambda I)^{-1}X^\top y.
$$
これは $\beta\sim\mathcal{N}(0,\,\tfrac{1}{\lambda}I)$ を事前とするベイズ線形回帰の MAP 解でもあります。

バイアス–バリアンスの観点では、$\lambda$ を増やすと分散が減り、バイアスが増加します。多重共線性（$X^\top X$ の条件数が大きい）に対して安定化効果があります。
```

```when
- 特徴量が多く相関が強い
- 過学習を抑えたい
- 係数の大きさを抑制したい
```

```advantages
- 計算が高速で安定
- 多重共線性に強い
- ハイパラが少なく扱いやすい
```

```disadvantages
- 重要特徴量の厳密なスパース化はできない（0になりにくい）
```

```params
- name: alpha
  description: 正則化強度（大きいほど係数を強く縮小）
  default: '1.0'
- name: fit_intercept
  description: 切片を推定するか
  default: 'true'
```

```code-example
from sklearn.linear_model import Ridge, RidgeClassifier
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = Ridge(alpha=1.0)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
```

```practical-example title="数値予測の安定化" description="多重共線性がある回帰データでの安定な予測">
from sklearn.linear_model import Ridge
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

pipe = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
pipe.fit(X_tr, y_tr)
print(pipe.score(X_te, y_te))
```

```tips
- 特徴量のスケールは標準化で整える
- alpha は対数スケールで探索
```
