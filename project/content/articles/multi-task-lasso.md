---
id: multi-task-lasso
title: マルチタスク Lasso
category: regression
description: 複数ターゲットを同時に学習し、共通のスパース構造を促進。
image: https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 8分
relatedArticles:
  - linear-regression
  - lasso
  - multi-task-elastic-net
---

複数の出力変数を同時に回帰し、タスク間で共有される有用特徴を選択します。

```theory
入力 $X\in\mathbb{R}^{n\times p}$、出力 $Y\in\mathbb{R}^{n\times K}$、係数行列 $B\in\mathbb{R}^{p\times K}$ とすると、マルチタスク Lasso は
$$
\min_{B}\; \frac{1}{2n}\lVert Y - X B\rVert_F^2 + \lambda\sum_{j=1}^p \lVert B_{j\,\bullet}\rVert_2
$$
であり、行（特徴）ごとの $\ell_{2,1}$ ノルムにより「行方向の共同スパース性」を促します。

ブロック座標降下の更新は、$z_j = \tfrac{1}{n}X_j^{\top}R\in\mathbb{R}^{1\times K}$ に対し、
$$
B_{j\,\bullet} \leftarrow \begin{cases}
\displaystyle \Big(1 - \frac{\lambda}{\lVert z_j\rVert_2}\Big)_+ \frac{z_j}{\tfrac{1}{n}\lVert X_j\rVert_2^2}, & z_j\neq 0,\\[8pt]
0, & z_j=0.
\end{cases}
$$
これはベクトル版のソフトしきい値（group soft-thresholding）です。
```

```when
- 複数ターゲットが相関
- 共有される特徴を抽出したい
```

```advantages
- タスク横断の特徴選択
```

```disadvantages
- 単一タスクよりハイパラ調整が難しい
```

```params
- name: alpha
  description: 正則化強度
  default: '1.0'
```

```code-example
from sklearn.linear_model import MultiTaskLasso
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_regression
import numpy as np

X, y = make_regression(n_samples=500, n_features=50, n_targets=2, noise=10.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = MultiTaskLasso(alpha=0.1)
model.fit(X_tr, y_tr)
print('R^2 (target 0):', model.score(X_te, y_te[:,0]))
```

```practical-example title="マルチ出力の同時予測" description="関連する2つの数値を同時予測">
from sklearn.linear_model import MultiTaskLasso
model = MultiTaskLasso(alpha=0.1).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
```

```tips
- 特徴量の標準化は必須
```
