---
id: elastic-net
title: Elastic-Net
category: regression
description: L1 と L2 を組み合わせ、スパース性と安定性を両立。
image: https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 9分
relatedArticles:
  - linear-regression
  - lasso
  - ridge-regression
---

Elastic-Net は L1 と L2 を併用し、相関のある特徴により安定な選択を促しつつスパース性も確保します。

```theory
Elastic-Net の目的関数は
$$
\min_{\beta}\; \frac{1}{2n}\lVert y - X\beta\rVert_2^2 + \lambda\big( (1-\alpha)\lVert\beta\rVert_1 + \tfrac{\alpha}{2}\lVert\beta\rVert_2^2 \big),\quad \alpha\in[0,1].
$$
座標降下の更新は Ridge 項により分母が膨らみ、
$$
z_j = \frac{1}{n}x_j^{\top} r_{-j},\qquad
\beta_j \leftarrow \frac{\mathcal{S}(z_j,\lambda(1-\alpha))}{\tfrac{1}{n}\lVert x_j\rVert_2^2 + \lambda\alpha}.
$$
また EN は拡張データ $\tilde X = \begin{bmatrix}X\\ \sqrt{n\lambda\alpha}\,I\end{bmatrix},\ \tilde y=\begin{bmatrix}y\\ 0\end{bmatrix}$ を用いた Lasso とみなせるため、相関特徴の「グルーピング効果」を示しやすくなります。
```

```when
- 相関が強い特徴が多い
- Lasso より安定な選択が欲しい
```

```advantages
- スパース性と安定性のバランス
```

```disadvantages
- ハイパラが増える（alpha, l1_ratio）
```

```params
- name: alpha
  description: 全体の正則化強度
  default: '1.0'
- name: l1_ratio
  description: L1 の比率（0=Ridge, 1=Lasso）
  default: '0.5'
```

```code-example
from sklearn.linear_model import ElasticNet
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split

X, y = make_regression(n_samples=400, n_features=80, noise=15.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = ElasticNet(alpha=0.5, l1_ratio=0.7)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
```

```practical-example title="相関特徴へのロバスト化" description="相関の強い説明変数での汎化性能向上">
from sklearn.linear_model import ElasticNet
model = ElasticNet(alpha=0.3, l1_ratio=0.5).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
```

```tips
- alpha と l1_ratio をグリッド探索
```
