---
id: least-angle-regression
title: Least Angle Regression (LAR)
category: regression
description: 特徴を段階的に追加する軽量な回帰。Lasso との関連も深い。
image: https://images.unsplash.com/photo-1499540633125-484965b60031?auto=format&fit=crop&w=1080&q=80
difficulty: 上級
readTime: 10分
relatedArticles:
  - linear-regression
  - lars-lasso
  - lasso
---

LAR は特徴量を段階的に追加し、Lasso と近い経路をたどるアルゴリズムです。高次元で計算効率に優れます。

```theory
LAR は以下を繰り返す逐次法です：
1) 残差 $r=y-X\beta$ と最も相関が大きい特徴 $j^*=\operatorname{argmax}_j |x_j^{\top} r|$ を選択し、活性集合 $A$ に追加。
2) $A$ の列空間で等角方向 $u_A = X_A w$ に沿って $\beta_A$ を連続的に増加。ここで
$$
w = \frac{(X_A^{\top}X_A)^{-1} \mathbf{1}}{\sqrt{\mathbf{1}^{\top} (X_A^{\top}X_A)^{-1} \mathbf{1}}},\qquad u_A = X_A w,
$$
は $X_A$ の各列と等しい角度をなす方向（equiangular）です。
3) 新たな特徴の相関が現在の相関に追いつく、または（Lasso 版では）ある係数が 0 に戻るまでステップし、イベントが起きたら $A$ を更新。

LARS-Lasso は上記に「係数が 0 を横切ったら変数を集合から除外」の規則を加え、Lasso の正則化経路（$\lambda$に対する解の折れ線軌道）を効率に辿ります。
```

```when
- 高次元・スパースで段階的選択を見たい
```

```advantages
- 計算効率が高い
```

```disadvantages
- 実運用では Elastic-Net 等がより堅牢なことも
```

```params
- name: n_nonzero_coefs
  description: 係数が 0 でない数の上限
  default: '500'
```

```code-example
from sklearn.linear_model import Lars
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=200, n_features=100, n_informative=10, noise=10.0, random_state=0)
model = Lars(n_nonzero_coefs=10).fit(X, y)
print(model.coef_[:5])
```

```practical-example title="段階的特徴選択" description="解釈を重視した特徴選択">
from sklearn.linear_model import Lars
model = Lars(n_nonzero_coefs=15).fit(X, y)
important = (model.coef_ != 0).nonzero()[0]
print('selected:', len(important))
```

```tips
- スケーリングと正規化で安定性を向上
```
