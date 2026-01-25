---
id: linear-regression
title: 線形回帰 (Ordinary Least Squares)
category: regression
description: データの線形な関係をモデル化。残差平方和を最小化する最も基本的な回帰アルゴリズム。
image: https://images.unsplash.com/photo-1537498425277-c283d32ef9db?q=80&w=2356&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D
difficulty: 初級
readTime: 5分
relatedArticles:
  - ridge-regression
  - lasso
  - elastic-net
---

線形回帰（普通最小二乗法: OLS）は、説明変数と目的変数の間に線形な関係を仮定し、誤差の二乗和を最小にするようにパラメータを推定します。

```theory
線形回帰モデルは以下のように表されます。
$$
\hat{y}(w, x) = w_0 + w_1 x_1 + \dots + w_p x_p
$$
scikit-learn の  LinearRegression  は、以下の残差平方和（RSS）を最小化する係数 $w = (w_1, \dots, w_p)$ を適合させます。
$$
\min_{w} \lVert Xw - y \rVert_2^2
$$

この手法は解が解析的に求まり、以下の正規方程式によって得られます。
$$
\hat{w} = (X^\top X)^{-1} X^\top y
$$
ただし、特徴量間に強い相関（多重共線性）がある場合、$X^\top X$ が特異行列に近くなり、解が不安定になる可能性があります。
```

```when
- 特徴量とターゲットに直線的な関係が期待できるとき
- モデルの解釈性を最優先したいとき（係数の意味が明確）
- ベースラインとしてのシンプルなモデルが必要なとき
```

```advantages
- 計算負荷が非常に低く、高速
- ハイパーパラメータの調整がほぼ不要
- 係数の値から各特徴量の影響度を直接解釈できる
```

```disadvantages
- 外れ値の影響を強く受けやすい
- 特徴量間の相関（多重共線性）に弱い
- 非線形な関係を捉えるには特徴量エンジニアリング（多項式特徴量など）が必要
```

```params
- name: fit_intercept
  description: 切片（$w_0$）を計算するかどうか。
  default: 'true'
- name: copy_X
  description: True の場合、X は上書きされずにコピーされる。
  default: 'true'
- name: n_jobs
  description: 計算に使用する CPU コア数。-1 で全コア使用。
  default: 'None'
- name: positive
  description: True に設定すると、係数がすべて正になるように強制する。
  default: 'false'
```

```code-example
from sklearn.linear_model import LinearRegression
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split

# データの生成
X, y = make_regression(n_samples=100, n_features=1, noise=10, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# モデルの学習
model = LinearRegression()
model.fit(X_train, y_train)

# 予測と評価
score = model.score(X_test, y_test)
print(f"R^2 Score: {score:.4f}")
print(f"Coefficients: {model.coef_}")
print(f"Intercept: {model.intercept_}")
```

```practical-example title="多項式回帰への拡張" description="線形モデルを用いて非線形な関係を捉える方法">
from sklearn.preprocessing import PolynomialFeatures
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LinearRegression

# 2次の多項式特徴量を追加して線形回帰を適用
model = make_pipeline(PolynomialFeatures(degree=2), LinearRegression())
model.fit(X_train, y_train)

print(f"Polynomial R^2 Score: {model.score(X_test, y_test):.4f}")
```

```tips
- 多重共線性がある場合は、Ridge 回帰などの正則化手法を検討してください。
- 事前にデータの散布図を確認し、線形性の仮定が妥当かチェックしましょう。
- 標準化（StandardScaler）は OLS 自体の精度には影響しませんが、係数の比較を容易にするために推奨されます。
```

