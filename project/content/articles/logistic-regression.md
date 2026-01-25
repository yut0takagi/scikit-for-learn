---
id: logistic-regression
title: ロジスティック回帰
category: classification
description: 二値分類の基本となるアルゴリズム。シンプルで解釈しやすい。
image: https://images.unsplash.com/photo-1666537072157-440346cea066?auto=format&fit=crop&w=1080&q=80
difficulty: 初級
readTime: 10分
relatedArticles:
  - linear-regression
  - svm
  - random-forest
---

データが概ね線形分離でき、確率的なスコアが欲しいときに有効です。モデル係数の解釈もしやすく、ベースラインとしても優秀です。

```theory
ロジスティック回帰はベルヌーイ分布を仮定した一般化線形モデル (GLM) で、リンク関数にロジットを用います。

二値ラベル $y\in\{0,1\}$、特徴量ベクトル $x\in\mathbb{R}^p$ に対し、
$$
P(y=1\mid x)=\sigma(\eta),\quad \eta = x^\top\beta + \beta_0,\quad \sigma(t)=\frac{1}{1+e^{-t}}
$$

対数尤度は $N$ サンプルで
$$
\ell(\beta,\beta_0)=\sum_{i=1}^N \Big\{ y_i\log\sigma(\eta_i) + (1-y_i)\log(1-\sigma(\eta_i)) \Big\}
$$
であり、負の対数尤度（ロジスティック損失）を最小化します。
$$
\mathcal{L}(\beta,\beta_0) = -\ell(\beta,\beta_0) = \sum_{i=1}^N \log\big(1+e^{-y_i( x_i^\top\beta + \beta_0)}\big)
$$

正則化（例えば L2）を加えると、
$$
\min_{\beta,\beta_0} \; \mathcal{L}(\beta,\beta_0) + \frac{\lambda}{2}\,\lVert\beta\rVert_2^2.
$$
これは $\beta\sim\mathcal{N}(0,\,\tfrac{1}{\lambda}I)$ のガウス事前を置いた MAP 推定に対応します（ベイズ的解釈）。

最尤推定は凸最適化であり、勾配とヘッセ行列は
$$
\nabla\mathcal{L}=X^\top(\hat p - y),\qquad H=X^\top W X\quad (W=\mathrm{diag}(\hat p_i(1-\hat p_i)))
$$
で与えられ、ニュートン法や LBFGS, SAG/SAGA などで解きます。
```

```when
- 二値分類問題（スパム判定、離反予測など）
- 確率出力が必要な場合
- モデルの解釈性が重要な場合
```

```advantages
- シンプルで高速
- 係数から特徴量の重要度を解釈できる
- 正則化が容易（L1/L2）
```

```disadvantages
- 非線形な境界は苦手
- 外れ値の影響を受けやすい
```

```params
- name: penalty
  description: 正則化の種類。'l1' | 'l2' | 'elasticnet' | 'none'
  default: 'l2'
- name: C
  description: 正則化の強さの逆数。小さいほど強い
  default: '1.0'
- name: max_iter
  description: 反復の最大回数
  default: '100'
```

```code-example
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

iris = load_iris()
X = iris.data[iris.target != 2]
y = iris.target[iris.target != 2]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

model = LogisticRegression(random_state=42)
model.fit(X_train, y_train)
print('acc:', accuracy_score(y_test, model.predict(X_test)))
```

```practical-example title="顧客離反予測システム" description="銀行の顧客が解約するかを予測します。"
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

df = pd.DataFrame({
  'age': [25,45,35,50,23,40,55,30],
  'balance': [5e4,1.2e5,8e4,1.5e5,3e4,1e5,2e5,6e4],
  'tenure': [2,10,5,15,1,8,20,3],
  'products': [1,3,2,4,1,2,3,1],
  'churn': [1,0,0,0,1,0,0,1]
})
X = df.drop('churn', axis=1)
y = df['churn']
scaler = StandardScaler()
X_train, X_test, y_train, y_test = train_test_split(scaler.fit_transform(X), y, test_size=0.25, random_state=42)
model = LogisticRegression().fit(X_train, y_train)
print('score:', model.score(X_test, y_test))
```

```tips
- 特徴量のスケール差が大きい場合は標準化
- 不均衡データでは class_weight='balanced' を検討
```
