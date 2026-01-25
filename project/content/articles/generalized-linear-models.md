---
id: generalized-linear-models
title: 一般化線形モデル（GLM）
category: regression
description: 応答分布とリンク関数を指定する回帰。Poisson/Tweedie など。
image: https://images.unsplash.com/photo-1551281044-c2f9c8a724b6?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 12分
relatedArticles:
  - logistic-regression
  - ridge-regression
---

GLM はガウス以外の分布（ポアソン、ガンマ、Tweedie など）を仮定し、適切なリンク関数で回帰を行います。

```theory
指数型分布族
$$
p(y\mid\theta,\phi)=\exp\left\{\frac{y\theta-b(\theta)}{a(\phi)} + c(y,\phi)\right\}
$$
で $\mu=\mathbb{E}[Y]=b'(\theta)$。GLM はリンク $g(\mu)=\eta=X\beta$ を仮定します。最尤は反復再重み付け最小二乗（IRLS）で解き、更新は
$$
\beta^{(t+1)} = (X^{\top} W X)^{-1} X^{\top} W z,
$$
$$
W = \operatorname{diag}\Big( \frac{(\partial\mu/\partial\eta)^2}{\operatorname{Var}(Y)} \Big),\qquad
z = \eta + (y-\mu)\,\frac{\partial\eta}{\partial\mu}.
$$
ポアソン回帰では $\operatorname{Var}(Y)=\mu,\ g(\mu)=\log\mu$、ロジスティック回帰ではベルヌーイ分布とロジットリンクになります。モデル比較には逸脱度（deviance）
$$
D=2\sum_i\big(\ell(y_i;y_i) - \ell(y_i;\hat\mu_i)\big)
$$
を用います。
```

```when
- カウントデータ（Poisson）や正の連続値（Gamma）
- ゼロ膨張や歪度の大きな応答
```

```advantages
- 分布に応じたロスで適合
```

```disadvantages
- 分布・リンクの選択が重要
```

```params
- name: power
  description: Tweedie のパワー（1=Poisson, 2=Gamma など）
  default: '1.5'
- name: alpha
  description: 正則化強度（TweedieRegressor）
  default: '0.0'
```

```code-example
from sklearn.linear_model import PoissonRegressor
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_regression
import numpy as np

# ダミーデータ（正の値へシフト）
X, y = make_regression(n_samples=400, n_features=10, noise=10.0, random_state=0)
y = np.abs(y) + 1.0
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = PoissonRegressor(alpha=0.0, max_iter=1000)
model.fit(X_tr, y_tr)
print(model.score(X_te, y_te))
```

```practical-example title="カウントデータの回帰" description="イベント回数などの予測">
from sklearn.linear_model import PoissonRegressor
model = PoissonRegressor(max_iter=2000).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
```

```tips
- 応答のスケールやゼロの扱いに注意
```
