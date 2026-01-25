---
id: multi-task-elastic-net
title: マルチタスク Elastic-Net
category: regression
description: 複数ターゲットを同時に学習し、共通特徴を安定選択。
image: https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 9分
relatedArticles:
  - linear-regression
  - multi-task-lasso
  - elastic-net
---

L1 と L2 の併用で、タスク横断のスパース性と安定性を両立します。

```theory
マルチタスク Elastic-Net は
$$
\min_{B}\; \frac{1}{2n}\lVert Y - X B\rVert_F^2 + \lambda\Big( (1-\alpha)\sum_{j=1}^p \lVert B_{j\,\bullet}\rVert_2 + \tfrac{\alpha}{2}\lVert B\rVert_F^2 \Big).
$$
$\ell_{2,1}$ による共同スパース性に加え、Frobenius ノルムで安定化します。ブロック座標降下の更新は
$$
z_j = \tfrac{1}{n}X_j^{\top}R,\qquad
B_{j\,\bullet} \leftarrow \frac{\Big(1 - \tfrac{\lambda(1-\alpha)}{\lVert z_j\rVert_2}\Big)_+}{\tfrac{1}{n}\lVert X_j\rVert_2^2 + \lambda\alpha}\; z_j.
$$
```

```when
- マルチ出力で相関がある
- スパースかつ安定な選択
```

```advantages
- タスク間で共有される重要特徴を安定に抽出
```

```disadvantages
- ハイパラが増える
```

```params
- name: alpha
  description: 正則化強度
  default: '1.0'
- name: l1_ratio
  description: L1 比率
  default: '0.5'
```

```code-example
from sklearn.linear_model import MultiTaskElasticNet
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split

X, y = make_regression(n_samples=400, n_features=40, n_targets=2, noise=10.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = MultiTaskElasticNet(alpha=0.5, l1_ratio=0.5)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
```

```practical-example title="共通特徴の抽出" description="マルチ指標の同時予測">
from sklearn.linear_model import MultiTaskElasticNet
model = MultiTaskElasticNet(alpha=0.2, l1_ratio=0.7).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
```

```tips
- 標準化してからチューニング
```
