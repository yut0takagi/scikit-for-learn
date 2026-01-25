---
id: bayesian-regression
title: ベイズ回帰
category: regression
description: 事前分布に基づく確率的回帰。予測の不確実性も扱える。
image: https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1080&q=80
difficulty: 上級
readTime: 10分
relatedArticles:
  - linear-regression
  - ridge-regression
  - generalized-linear-models
---

ベイズ回帰は係数に事前分布を置き、データから事後分布を推定します。予測区間や不確実性推定が可能です。

```theory
ガウスノイズの線形モデル
$$
y\mid X,w,\alpha \sim \mathcal{N}(Xw,\,\alpha^{-1}I),\qquad w\sim\mathcal{N}(0,\,\lambda^{-1}I)
$$
の下で、事後分布は閉形式
$$
S_N=(\lambda I+\alpha X^{\top}X)^{-1},\qquad m_N=\alpha S_N X^{\top} y,\qquad w\mid\mathcal{D}\sim\mathcal{N}(m_N,\,S_N).
$$
新点 $x_*$ の予測は
$$
y_*\mid x_*,\mathcal{D}\sim \mathcal{N}\big(x_*^{\top} m_N,\; \alpha^{-1} + x_*^{\top} S_N x_*\big)
$$
で、平均と分散が得られます。ハイパラ $\alpha,\lambda$ は周辺尤度の最大化（エビデンス近似）やガンマ事前を用いた Empirical Bayes で推定します。ARD では各重みに別の精度 $\lambda_j$ を持たせ、スパース化を促します。
```

```when
- 予測の不確実性を扱いたい
- 事前知見をモデルに反映したい
```

```advantages
- 予測分布を得られる
```

```disadvantages
- ハイパラや事前の選択に感度
```

```params
- name: alpha_1
  description: 係数のガンマ事前の形状パラメータ
  default: '1e-6'
- name: alpha_2
  description: 係数のガンマ事前の尺度パラメータ
  default: '1e-6'
```

```code-example
from sklearn.linear_model import BayesianRidge
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = BayesianRidge().fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
```

```practical-example title="予測不確実性の推定" description="予測区間の活用">
import numpy as np
from sklearn.linear_model import BayesianRidge

model = BayesianRidge().fit(X_tr, y_tr)
y_mean, y_std = model.predict(X_te, return_std=True)
print(np.mean(y_std))
```

```tips
- 標準化と特徴選択で安定化
```
