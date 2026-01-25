---
id: lasso
title: Lasso（L1 正則化）
category: regression
description: L1 正則化によりスパースな解を得て特徴量選択を同時に行う。
image: https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 9分
relatedArticles:
  - linear-regression
  - ridge-regression
  - elastic-net
---

Lasso は L1 正則化で不要な係数を 0 にし、モデルの解釈性を高めます。高次元・スパースな問題で有効です。

```theory
Lasso は二乗誤差に L1 罰則を加えた凸最適化です。
$$
\min_{\beta}\; \frac{1}{2n}\,\lVert y - X\beta\rVert_2^2 + \lambda\,\lVert\beta\rVert_1
$$
KKT（最適性）条件は
$$
\frac{1}{n}X^{\top}(y - X\hat\beta) \in \lambda\,\partial\lVert\hat\beta\rVert_1,
\qquad
\partial\lVert\beta\rVert_1 = \{ s\in\mathbb{R}^p: s_j = \operatorname{sign}(\beta_j)\ (\beta_j\neq0),\; s_j\in[-1,1]\ (\beta_j=0)\}.
$$

座標降下（1変数ずつ最適化）では、残差 $r_{-j}=y-\sum_{k\neq j}x_k\beta_k$ を用いて
$$
z_j = \frac{1}{n}x_j^{\top} r_{-j},\qquad
\beta_j \leftarrow \frac{\mathcal{S}(z_j,\lambda)}{\frac{1}{n}\lVert x_j\rVert_2^2},
\quad
\mathcal{S}(z,\lambda)=\operatorname{sign}(z)\,\max(|z|-\lambda,\,0)
$$
というソフトしきい値（soft-thresholding）更新になります。

ベイズ的には、$\beta_j\overset{\text{i.i.d.}}\sim\operatorname{Laplace}(0,\,b)$ の事前分布を置いた MAP 推定に対応し、$\lambda\propto 1/b$ と解釈できます。
```

```when
- 特徴量選択を同時に行いたい
- 高次元・スパースな特徴
```

```advantages
- 係数が 0 になり、解釈性が高い
```

```disadvantages
- 相関の強い特徴ではどれか一部だけ選ばれやすい
```

```params
- name: alpha
  description: 正則化強度（大きいほど係数がより 0 に）
  default: '1.0'
```

```code-example
from sklearn.linear_model import Lasso
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=500, n_features=100, n_informative=10, noise=10.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = Lasso(alpha=0.1)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
```

```practical-example title="スパース回帰" description="重要特徴量の抽出と予測">
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Lasso

pipe = make_pipeline(StandardScaler(), Lasso(alpha=0.1))
pipe.fit(X_tr, y_tr)
print(pipe.score(X_te, y_te))
```

```tips
- スケーリング後に alpha を探索
```
