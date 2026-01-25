export interface Article {
  id: string;
  title: string;
  category: 'classification' | 'regression' | 'clustering' | 'preprocessing' | 'ensemble';
  description: string;
  icon: string;
  image: string;
  difficulty: '初級' | '中級' | '上級';
  readTime: string;
  overview: string;
  // Optional theory section in Markdown-like text with $$...$$ math blocks
  theory?: string;
  whenToUse: string[];
  advantages: string[];
  disadvantages: string[];
  parameters: {
    name: string;
    description: string;
    default?: string;
  }[];
  codeExample: string;
  practicalExample: {
    title: string;
    description: string;
    code: string;
  };
  tips: string[];
  relatedArticles: string[];
}

export const algorithmArticles: Article[] = [
  {
    id: 'logistic-regression',
    title: 'ロジスティック回帰',
    category: 'classification',
    description: '二値分類の基本となるアルゴリズム。シンプルで解釈しやすい。',
    icon: 'Target',
    image: 'https://images.unsplash.com/photo-1666537072157-440346cea066?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lYXIlMjByZWdyZXNzaW9uJTIwZ3JhcGh8ZW58MXx8fHwxNzY5MzMyMjI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    difficulty: '初級',
    readTime: '10分',
    overview: `ロジスティック回帰は、分類タスクで最も基本的で広く使用されているアルゴリズムの一つです。名前に「回帰」とありますが、実際には分類問題を解くために使用されます。

ロジスティック回帰は、入力変数の線形結合をシグモイド関数に通すことで、0から1の間の確率値を出力します。この確率値を閾値（通常は0.5）で分けることで、クラス分類を行います。

数学的には、以下の式で表されます：
P(y=1|x) = 1 / (1 + e^(-z))
ここで、z = β₀ + β₁x₁ + β₂x₂ + ... + βₙxₙ`,
    whenToUse: [
      '二値分類問題（スパムメール判定、顧客離反予測など）',
      '確率的な予測が必要な場合',
      'モデルの解釈性が重要な場合',
      'データが線形分離可能な場合',
      '特徴量の重要度を知りたい場合',
    ],
    advantages: [
      'シンプルで理解しやすい',
      '計算が高速で、大規模データにも適用可能',
      '確率値を出力するため、信頼度がわかる',
      '過学習しにくい',
      '特徴量の重要度を係数から判断できる',
      '正則化（L1、L2）を適用しやすい',
    ],
    disadvantages: [
      '線形分離できない複雑なパターンには不向き',
      '外れ値の影響を受けやすい',
      '特徴量間の相互作用を自動で捉えられない',
      '多クラス分類では計算コストが増加する',
    ],
    parameters: [
      {
        name: 'penalty',
        description: '正則化の種類。L1（\'l1\'）、L2（\'l2\'）、Elastic Net（\'elasticnet\'）、なし（\'none\'）から選択',
        default: '\'l2\'',
      },
      {
        name: 'C',
        description: '正則化の強さの逆数。小さい値ほど強い正則化',
        default: '1.0',
      },
      {
        name: 'max_iter',
        description: 'ソルバーの最大反復回数',
        default: '100',
      },
      {
        name: 'solver',
        description: '最適化アルゴリズム（\'lbfgs\', \'liblinear\', \'newton-cg\', \'sag\', \'saga\'）',
        default: '\'lbfgs\'',
      },
      {
        name: 'random_state',
        description: 'データをシャッフルする際の乱数シード',
        default: 'None',
      },
    ],
    codeExample: `from sklearn.linear_model import LogisticRegression
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

# データの読み込み（二値分類用に最初の2クラスのみ使用）
iris = load_iris()
X = iris.data[iris.target != 2]
y = iris.target[iris.target != 2]

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# モデルの作成と訓練
model = LogisticRegression(random_state=42)
model.fit(X_train, y_train)

# 予測
y_pred = model.predict(X_test)
y_proba = model.predict_proba(X_test)

# 評価
print(f'精度: {accuracy_score(y_test, y_pred):.3f}')
print('\\n分類レポート:')
print(classification_report(y_test, y_pred))

# 特徴量の重要度（係数）
print('\\n特徴量の係数:')
for i, coef in enumerate(model.coef_[0]):
    print(f'{iris.feature_names[i]}: {coef:.3f}')`,
    practicalExample: {
      title: '顧客離反予測システム',
      description: '銀行の顧客が解約するかどうかを予測するモデルを構築します。',
      code: `import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import confusion_matrix, roc_auc_score

# サンプルデータの作成
data = {
    '年齢': [25, 45, 35, 50, 23, 40, 55, 30],
    '残高': [50000, 120000, 80000, 150000, 30000, 100000, 200000, 60000],
    '利用期間': [2, 10, 5, 15, 1, 8, 20, 3],
    '製品数': [1, 3, 2, 4, 1, 2, 3, 1],
    '解約': [1, 0, 0, 0, 1, 0, 0, 1]
}
df = pd.DataFrame(data)

# 特徴量とターゲットの分離
X = df.drop('解約', axis=1)
y = df['解約']

# データの標準化
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.25, random_state=42
)

# モデルの訓練
model = LogisticRegression(random_state=42)
model.fit(X_train, y_train)

# 予測と評価
y_pred = model.predict(X_test)
y_pred_proba = model.predict_proba(X_test)[:, 1]

print(f'正解率: {model.score(X_test, y_test):.3f}')
print(f'AUC: {roc_auc_score(y_test, y_pred_proba):.3f}')
print('\\n混同行列:')
print(confusion_matrix(y_test, y_pred))

# 新規顧客の予測
new_customer = [[35, 90000, 6, 2]]
new_customer_scaled = scaler.transform(new_customer)
churn_probability = model.predict_proba(new_customer_scaled)[0][1]
print(f'\\n解約確率: {churn_probability:.1%}')`,
    },
    tips: [
      '特徴量のスケールが異なる場合は、StandardScalerで標準化することを推奨',
      '多重共線性（特徴量間の強い相関）がある場合、L2正則化を使用',
      '特徴量選択をしたい場合は、L1正則化（penalty=\'l1\'）を使用',
      '不均衡データの場合、class_weightパラメータを\'balanced\'に設定',
      '確率の閾値を調整することで、精度とリコールのバランスを調整可能',
    ],
    relatedArticles: ['linear-regression', 'svm', 'random-forest'],
  },
  {
    id: 'random-forest',
    title: 'ランダムフォレスト',
    category: 'classification',
    description: '複数の決定木を組み合わせた強力なアンサンブル学習手法',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1613301250707-29bb81312a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWNpc2lvbiUyMHRyZWUlMjBkaWFncmFtfGVufDF8fHx8MTc2OTMzMjIzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    difficulty: '中級',
    readTime: '15分',
    overview: `ランダムフォレストは、複数の決定木を構築し、それらの予測を集約することで高精度な予測を実現するアンサンブル学習手法です。

「森（フォレスト）」という名前の通り、多数の「木（決定木）」を組み合わせて使用します。各決定木は、データの異なるサブセットと特徴量のサブセットを使って訓練されます。

分類問題では多数決、回帰問題では平均を取ることで最終的な予測を行います。この手法により、個々の決定木の弱点を補い、過学習を防ぎつつ高い予測精度を実現します。`,
    whenToUse: [
      '高い予測精度が求められる場合',
      'データに非線形な関係が含まれる場合',
      '特徴量の重要度を知りたい場合',
      'データに欠損値や外れ値が含まれる場合',
      '過学習を避けたい場合',
    ],
    advantages: [
      '高い予測精度を実現できる',
      '過学習しにくい',
      '特徴量のスケーリングが不要',
      '欠損値に対してロバスト',
      '特徴量の重要度を計算できる',
      '分類と回帰の両方に使える',
      'ハイパーパラメータのチューニングが比較的容易',
    ],
    disadvantages: [
      'モデルの解釈性が低い',
      '訓練時間が長い（特に木の数が多い場合）',
      'メモリ使用量が多い',
      '外挿（訓練データの範囲外の予測）が苦手',
      'リアルタイム予測には向かない場合がある',
    ],
    parameters: [
      {
        name: 'n_estimators',
        description: '決定木の数。多いほど性能が向上するが計算コストも増加',
        default: '100',
      },
      {
        name: 'max_depth',
        description: '各決定木の最大深さ。Noneの場合は制限なし',
        default: 'None',
      },
      {
        name: 'min_samples_split',
        description: 'ノードを分割するために必要な最小サンプル数',
        default: '2',
      },
      {
        name: 'min_samples_leaf',
        description: '葉ノードに必要な最小サンプル数',
        default: '1',
      },
      {
        name: 'max_features',
        description: '各分割で考慮する特徴量の最大数',
        default: '\'sqrt\'',
      },
      {
        name: 'random_state',
        description: '乱数シード',
        default: 'None',
      },
    ],
    codeExample: `from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import accuracy_score, confusion_matrix
import numpy as np

# データの読み込み
iris = load_iris()
X, y = iris.data, iris.target

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# モデルの作成と訓練
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=5,
    random_state=42
)
model.fit(X_train, y_train)

# 予測
y_pred = model.predict(X_test)

# 評価
print(f'精度: {accuracy_score(y_test, y_pred):.3f}')
print('\\n混同行列:')
print(confusion_matrix(y_test, y_pred))

# 交差検証
cv_scores = cross_val_score(model, X, y, cv=5)
print(f'\\n交差検証スコア: {cv_scores.mean():.3f} (+/- {cv_scores.std():.3f})')

# 特徴量の重要度
feature_importance = pd.DataFrame({
    '特徴量': iris.feature_names,
    '重要度': model.feature_importances_
}).sort_values('重要度', ascending=False)

print('\\n特徴量の重要度:')
print(feature_importance)`,
    practicalExample: {
      title: '医療診断支援システム',
      description: '患者の症状データから病気を診断するシステムを構築します。',
      code: `import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.metrics import classification_report, roc_auc_score

# サンプルデータの作成
np.random.seed(42)
n_samples = 200

data = {
    '年齢': np.random.randint(20, 80, n_samples),
    '血圧': np.random.randint(90, 180, n_samples),
    '血糖値': np.random.randint(70, 200, n_samples),
    'BMI': np.random.uniform(18, 35, n_samples),
    '運動頻度': np.random.randint(0, 7, n_samples),
    '喫煙': np.random.randint(0, 2, n_samples),
}

# ターゲット変数（複雑な条件で生成）
data['病気'] = ((data['年齢'] > 50) & (data['血圧'] > 140) | 
               (data['血糖値'] > 150) & (data['BMI'] > 30)).astype(int)

df = pd.DataFrame(data)

# 特徴量とターゲットの分離
X = df.drop('病気', axis=1)
y = df['病気']

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42, stratify=y
)

# ハイパーパラメータのグリッドサーチ
param_grid = {
    'n_estimators': [50, 100, 200],
    'max_depth': [3, 5, 7],
    'min_samples_split': [2, 5],
}

grid_search = GridSearchCV(
    RandomForestClassifier(random_state=42),
    param_grid,
    cv=5,
    scoring='roc_auc',
    n_jobs=-1
)

grid_search.fit(X_train, y_train)

# 最良のモデルで予測
best_model = grid_search.best_estimator_
y_pred = best_model.predict(X_test)
y_pred_proba = best_model.predict_proba(X_test)[:, 1]

print(f'最良のパラメータ: {grid_search.best_params_}')
print(f'\\nテストデータのAUC: {roc_auc_score(y_test, y_pred_proba):.3f}')
print('\\n分類レポート:')
print(classification_report(y_test, y_pred, 
                          target_names=['健康', '病気']))

# 特徴量の重要度
feature_importance = pd.DataFrame({
    '特徴量': X.columns,
    '重要度': best_model.feature_importances_
}).sort_values('重要度', ascending=False)

print('\\n特徴量の重要度:')
print(feature_importance)`,
    },
    tips: [
      'n_estimatorsは100-200程度から始めて、精度の向上が見られなくなるまで増やす',
      'max_depthを制限することで過学習を防ぐ',
      '不均衡データの場合、class_weight=\'balanced\'を設定',
      'n_jobs=-1で全てのCPUコアを使用して高速化',
      'feature_importances_で重要でない特徴量を除去し、モデルを簡略化',
      'out-of-bag (OOB) エラーを使って検証データなしで性能評価可能',
    ],
    relatedArticles: ['decision-tree', 'gradient-boosting', 'extra-trees'],
  },
  {
    id: 'svm',
    title: 'サポートベクターマシン (SVM)',
    category: 'classification',
    description: 'マージン最大化による強力な分類アルゴリズム',
    icon: 'Brain',
    image: 'https://images.unsplash.com/photo-1620372426754-cdcabc38d2e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2lmaWNhdGlvbiUyMGFsZ29yaXRobXxlbnwxfHx8fDE3NjkzMzIyMjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    difficulty: '中級',
    readTime: '12分',
    overview: `サポートベクターマシン（SVM）は、クラス間のマージン（間隔）を最大化することで分類を行う強力なアルゴリズムです。

SVMの核となるアイデアは、2つのクラスを分ける「最適な」超平面（決定境界）を見つけることです。この超平面は、両クラスのデータポイントから最も遠い位置に配置されます。

カーネルトリックと呼ばれる技術を使うことで、線形分離できないデータも高次元空間に写像して分類できます。これにより、複雑な非線形パターンも扱えます。`,
    whenToUse: [
      '高次元データ（特徴量が多い）の分類',
      'データが線形分離可能、または非線形だがカーネルで分離可能な場合',
      'サンプル数が中程度の場合',
      '外れ値に強いモデルが必要な場合',
      '精度が重要で、計算時間に余裕がある場合',
    ],
    advantages: [
      '高次元データでも効果的',
      'メモリ効率が良い（サポートベクターのみ保存）',
      'カーネルトリックで非線形パターンにも対応',
      '過学習しにくい（マージン最大化により）',
      '外れ値の影響を受けにくい',
    ],
    disadvantages: [
      '大規模データには不向き（計算コストが高い）',
      'ハイパーパラメータの調整が難しい',
      '確率値を直接出力しない',
      'モデルの解釈が困難',
      '多クラス分類では複雑になる',
    ],
    parameters: [
      {
        name: 'C',
        description: '正則化パラメータ。大きいほどマージンが小さくなり、訓練データに適合',
        default: '1.0',
      },
      {
        name: 'kernel',
        description: 'カーネル関数（\'linear\', \'poly\', \'rbf\', \'sigmoid\'）',
        default: '\'rbf\'',
      },
      {
        name: 'gamma',
        description: 'RBFカーネルの幅パラメータ。\'scale\'または\'auto\'も可',
        default: '\'scale\'',
      },
      {
        name: 'degree',
        description: '多項式カーネルの次数',
        default: '3',
      },
      {
        name: 'class_weight',
        description: 'クラスの重み。不均衡データには\'balanced\'を推奨',
        default: 'None',
      },
    ],
    codeExample: `from sklearn.svm import SVC
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, classification_report
import numpy as np

# データの生成
X, y = make_classification(
    n_samples=200,
    n_features=4,
    n_informative=3,
    n_redundant=1,
    random_state=42
)

# データの標準化（SVMでは重要！）
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.3, random_state=42
)

# 線形カーネルのSVM
linear_svm = SVC(kernel='linear', random_state=42)
linear_svm.fit(X_train, y_train)
y_pred_linear = linear_svm.predict(X_test)

print('線形カーネル:')
print(f'精度: {accuracy_score(y_test, y_pred_linear):.3f}')

# RBFカーネルのSVM
rbf_svm = SVC(kernel='rbf', C=1.0, gamma='scale', random_state=42)
rbf_svm.fit(X_train, y_train)
y_pred_rbf = rbf_svm.predict(X_test)

print('\\nRBFカーネル:')
print(f'精度: {accuracy_score(y_test, y_pred_rbf):.3f}')
print('\\nサポートベクター数:', len(rbf_svm.support_))

# 決定関数（マージンからの距離）
decision_values = rbf_svm.decision_function(X_test[:5])
print('\\n最初の5サンプルの決定関数値:')
print(decision_values)`,
    practicalExample: {
      title: '画像認識：手書き数字の分類',
      description: 'MNISTデータセットを使って手書き数字を分類します。',
      code: `from sklearn.svm import SVC
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix
import numpy as np

# 手書き数字データセットの読み込み
digits = load_digits()
X, y = digits.data, digits.target

print(f'データサイズ: {X.shape}')
print(f'クラス数: {len(np.unique(y))}')

# データの標準化
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42, stratify=y
)

# ハイパーパラメータのグリッドサーチ
param_grid = {
    'C': [0.1, 1, 10],
    'gamma': ['scale', 0.001, 0.01],
    'kernel': ['rbf', 'linear']
}

grid_search = GridSearchCV(
    SVC(),
    param_grid,
    cv=3,
    scoring='accuracy',
    n_jobs=-1,
    verbose=1
)

print('\\nグリッドサーチ開始...')
grid_search.fit(X_train, y_train)

# 最良のモデル
best_svm = grid_search.best_estimator_
print(f'\\n最良のパラメータ: {grid_search.best_params_}')

# テストデータで評価
y_pred = best_svm.predict(X_test)

print(f'\\nテスト精度: {best_svm.score(X_test, y_test):.3f}')
print('\\n分類レポート:')
print(classification_report(y_test, y_pred))

# 誤分類の例を表示
misclassified = X_test[y_test != y_pred]
print(f'\\n誤分類されたサンプル数: {len(misclassified)}')`,
    },
    tips: [
      '必ずデータを標準化してから使用する（StandardScaler）',
      'まずlinearカーネルを試し、性能が不十分ならrbfカーネルを使用',
      'Cとgammaのグリッドサーチで最適なパラメータを見つける',
      'サンプル数が10,000を超える場合はLinearSVCの使用を検討',
      '不均衡データではclass_weight=\'balanced\'を設定',
      'probability=Trueで確率値を取得できるが、計算コストが増加',
    ],
    relatedArticles: ['logistic-regression', 'random-forest', 'knn'],
  },
  {
    id: 'linear-regression',
    title: '線形回帰',
    category: 'regression',
    description: '連続値予測の最も基本的なアルゴリズム',
    icon: 'TrendingUp',
    image: 'https://images.unsplash.com/photo-1666537072157-440346cea066?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lYXIlMjByZWdyZXNzaW9uJTIwZ3JhcGh8ZW58MXx8fHwxNzY5MzMyMjI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    difficulty: '初級',
    readTime: '10分',
    overview: `線形回帰は、機械学習における最も基本的かつ重要な回帰アルゴリズムです。入力変数（説明変数）と出力変数（目的変数）の間の線形関係をモデル化します。

数学的には、以下の式で表されます：
y = β₀ + β₁x₁ + β₂x₂ + ... + βₙxₙ + ε

ここで、βは係数（パラメータ）、εは誤差項です。線形回帰は、実際の値と予測値の差（残差）の二乗和を最小化する係数を求めます。

シンプルで解釈しやすく、多くの実問題で有効に機能します。`,
    whenToUse: [
      '入力と出力の間に線形関係がある場合',
      'モデルの解釈性が重要な場合',
      '予測の根拠を説明する必要がある場合',
      '連続値の予測が必要な場合',
      'ベースラインモデルとして',
    ],
    advantages: [
      '非常にシンプルで理解しやすい',
      '計算が高速',
      '各特徴量の影響度を係数から判断できる',
      '外挿（訓練範囲外の予測）が可能',
      '少ないデータでも動作する',
      '理論的な基礎がしっかりしている',
    ],
    disadvantages: [
      '非線形関係を捉えられない',
      '外れ値の影響を受けやすい',
      '多重共線性の影響を受ける',
      '特徴量間の相互作用を自動で捉えられない',
    ],
    parameters: [
      {
        name: 'fit_intercept',
        description: '切片（β₀）を計算するかどうか',
        default: 'True',
      },
      {
        name: 'normalize',
        description: 'fitの前にデータを正規化するか（非推奨、StandardScaler使用推奨）',
        default: 'False',
      },
      {
        name: 'copy_X',
        description: 'Xのコピーを作成するか',
        default: 'True',
      },
      {
        name: 'n_jobs',
        description: '計算に使用するCPUコア数',
        default: 'None',
      },
    ],
    codeExample: `from sklearn.linear_model import LinearRegression
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import numpy as np

# カリフォルニア住宅データセットの読み込み
housing = fetch_california_housing()
X, y = housing.data, housing.target

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42
)

# モデルの作成と訓練
model = LinearRegression()
model.fit(X_train, y_train)

# 予測
y_pred = model.predict(X_test)

# 評価
mse = mean_squared_error(y_test, y_pred)
rmse = np.sqrt(mse)
mae = mean_absolute_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

print(f'RMSE: {rmse:.3f}')
print(f'MAE: {mae:.3f}')
print(f'R² スコア: {r2:.3f}')

# 係数の確認
print('\\n特徴量の係数:')
for feature, coef in zip(housing.feature_names, model.coef_):
    print(f'{feature}: {coef:.3f}')
print(f'切片: {model.intercept_:.3f}')

# 予測値と実測値の比較
print('\\n最初の5件の予測:')
for i in range(5):
    print(f'実測値: {y_test[i]:.2f}, 予測値: {y_pred[i]:.2f}')`,
    practicalExample: {
      title: '不動産価格予測システム',
      description: '住宅の特徴から価格を予測するシステムを構築します。',
      code: `import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_squared_error, r2_score
import matplotlib.pyplot as plt

# サンプルデータの作成
np.random.seed(42)
n_samples = 100

data = {
    '面積': np.random.uniform(50, 200, n_samples),
    '築年数': np.random.uniform(0, 40, n_samples),
    '駅距離': np.random.uniform(1, 30, n_samples),
    '部屋数': np.random.randint(1, 6, n_samples),
}

# 価格を生成（面積と正の相関、築年数・駅距離と負の相関）
data['価格'] = (
    data['面積'] * 30 
    - data['築年数'] * 5 
    - data['駅距離'] * 10 
    + data['部屋数'] * 200 
    + np.random.normal(0, 500, n_samples)
)

df = pd.DataFrame(data)

# 特徴量とターゲットの分離
X = df.drop('価格', axis=1)
y = df['価格']

# データの標準化
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 訓練データとテストデータに分割
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

# モデルの訓練
model = LinearRegression()
model.fit(X_train, y_train)

# 予測
y_pred = model.predict(X_test)

# 評価
print(f'R² スコア: {r2_score(y_test, y_pred):.3f}')
print(f'RMSE: {np.sqrt(mean_squared_error(y_test, y_pred)):.2f}万円')

# 交差検証
cv_scores = cross_val_score(
    model, X_scaled, y, cv=5, scoring='r2'
)
print(f'\\n交差検証 R² スコア: {cv_scores.mean():.3f} (+/- {cv_scores.std():.3f})')

# 特徴量の重要度
feature_importance = pd.DataFrame({
    '特徴量': X.columns,
    '係数': model.coef_
}).sort_values('係数', key=abs, ascending=False)

print('\\n特徴量の係数（標準化後）:')
print(feature_importance)

# 新しい物件の価格予測
new_property = pd.DataFrame({
    '面積': [80],
    '築年数': [10],
    '駅距離': [5],
    '部屋数': [3]
})
new_property_scaled = scaler.transform(new_property)
predicted_price = model.predict(new_property_scaled)[0]

print(f'\\n新規物件の予測価格: {predicted_price:.2f}万円')`,
    },
    tips: [
      '特徴量のスケールが異なる場合は必ず標準化する',
      '多重共線性がある場合は、Ridge回帰やLasso回帰を検討',
      '残差プロット（residual plot）で線形性の仮定を確認',
      'R²スコアだけでなく、RMSEやMAEも確認する',
      '外れ値がある場合は、RANSACやHuber回帰を検討',
      '多項式特徴量（PolynomialFeatures）で非線形関係を捉えられる',
    ],
    relatedArticles: ['ridge-regression', 'lasso-regression', 'polynomial-regression'],
  },
  {
    id: 'kmeans',
    title: 'K-Means クラスタリング',
    category: 'clustering',
    description: '最も一般的な教師なし学習アルゴリズム',
    icon: 'Grid3x3',
    image: 'https://images.unsplash.com/photo-1664854953181-b12e6dda8b7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbHVzdGVyaW5nJTIwZGF0YSUyMHBvaW50c3xlbnwxfHx8fDE3NjkzMzIyMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    difficulty: '初級',
    readTime: '12分',
    overview: `K-Meansは、データをK個のクラスタ（グループ）に分割する教師なし学習アルゴリズムです。ラベルのないデータから自動的にパターンを発見します。

アルゴリズムの動作：
1. K個のクラスタ中心をランダムに初期化
2. 各データポイントを最も近いクラスタ中心に割り当て
3. 各クラスタの中心を、そのクラスタに属するデータポイントの平均で更新
4. 収束するまで2-3を繰り返す

シンプルで高速、大規模データにも適用可能です。`,
    whenToUse: [
      'データをグループ化したい場合',
      'カスタマーセグメンテーション',
      '画像圧縮',
      '異常検知の前処理',
      'データの構造を理解したい場合',
    ],
    advantages: [
      'シンプルで理解しやすい',
      '計算が高速',
      '大規模データに適用可能',
      'クラスタ数を指定できる',
      '実装が簡単',
    ],
    disadvantages: [
      'クラスタ数Kを事前に指定する必要がある',
      '初期値に依存（局所最適解に陥る可能性）',
      '外れ値の影響を受けやすい',
      '球状のクラスタしか見つけられない',
      '異なるサイズや密度のクラスタには不向き',
    ],
    parameters: [
      {
        name: 'n_clusters',
        description: 'クラスタの数K',
        default: '8',
      },
      {
        name: 'init',
        description: '初期化方法（\'k-means++\', \'random\'）',
        default: '\'k-means++\'',
      },
      {
        name: 'n_init',
        description: '異なる初期値での実行回数',
        default: '10',
      },
      {
        name: 'max_iter',
        description: '最大反復回数',
        default: '300',
      },
      {
        name: 'random_state',
        description: '乱数シード',
        default: 'None',
      },
    ],
    codeExample: `from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score
import numpy as np
import matplotlib.pyplot as plt

# サンプルデータの生成
X, y_true = make_blobs(
    n_samples=300,
    centers=4,
    cluster_std=0.6,
    random_state=42
)

# データの標準化
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# K-Meansモデルの作成と訓練
kmeans = KMeans(
    n_clusters=4,
    init='k-means++',
    n_init=10,
    random_state=42
)
kmeans.fit(X_scaled)

# クラスタラベルの取得
labels = kmeans.labels_
centers = kmeans.cluster_centers_

# 評価
inertia = kmeans.inertia_  # クラスタ内平方和
silhouette = silhouette_score(X_scaled, labels)

print(f'クラスタ内平方和: {inertia:.3f}')
print(f'シルエットスコア: {silhouette:.3f}')
print(f'反復回数: {kmeans.n_iter_}')

# 各クラスタのサイズ
unique, counts = np.unique(labels, return_counts=True)
print('\\n各クラスタのサンプル数:')
for cluster, count in zip(unique, counts):
    print(f'クラスタ {cluster}: {count}サンプル')

# 新しいデータポイントの予測
new_data = [[0, 0]]
new_data_scaled = scaler.transform(new_data)
predicted_cluster = kmeans.predict(new_data_scaled)
print(f'\\n新しいデータポイントのクラスタ: {predicted_cluster[0]}')`,
    practicalExample: {
      title: '顧客セグメンテーション',
      description: '顧客の購買行動に基づいてグループ化します。',
      code: `import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score
import matplotlib.pyplot as plt

# サンプルデータの作成
np.random.seed(42)
n_customers = 200

data = {
    '顧客ID': range(1, n_customers + 1),
    '年間購入額': np.random.uniform(1000, 100000, n_customers),
    '購入回数': np.random.randint(1, 50, n_customers),
    '平均購入額': np.random.uniform(500, 5000, n_customers),
    '会員期間': np.random.randint(1, 120, n_customers),
}

df = pd.DataFrame(data)

# 特徴量の選択
features = ['年間購入額', '購入回数', '平均購入額', '会員期間']
X = df[features]

# データの標準化
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# エルボー法で最適なクラスタ数を探す
inertias = []
silhouette_scores = []
K_range = range(2, 11)

for k in K_range:
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    kmeans.fit(X_scaled)
    inertias.append(kmeans.inertia_)
    silhouette_scores.append(silhouette_score(X_scaled, kmeans.labels_))

# 最適なK（シルエットスコアが最大）
optimal_k = K_range[np.argmax(silhouette_scores)]
print(f'最適なクラスタ数: {optimal_k}')

# 最適なKでモデルを訓練
final_kmeans = KMeans(n_clusters=optimal_k, random_state=42, n_init=10)
df['クラスタ'] = final_kmeans.fit_predict(X_scaled)

# 各クラスタの特徴を分析
print('\\n各クラスタの特性:')
cluster_summary = df.groupby('クラスタ')[features].mean()
print(cluster_summary)

# クラスタのサイズ
print('\\n各クラスタの顧客数:')
print(df['クラスタ'].value_counts().sort_index())

# クラスタのラベル付け（ビジネス的な解釈）
cluster_labels = {
    0: 'ゴールド顧客',
    1: '一般顧客',
    2: '休眠顧客',
    # 最適なKに応じて調整
}

# 各クラスタの中心点の特徴
print('\\nクラスタ中心の特徴（元のスケール）:')
centers_original = scaler.inverse_transform(final_kmeans.cluster_centers_)
centers_df = pd.DataFrame(centers_original, columns=features)
print(centers_df)`,
    },
    tips: [
      'エルボー法やシルエットスコアで最適なクラスタ数を決定',
      'データを必ず標準化してから適用（StandardScaler）',
      'init=\'k-means++\'で初期化を改善（デフォルト）',
      '複数回実行して最良の結果を選択（n_init=10など）',
      '外れ値が多い場合はDBSCANなど他のアルゴリズムを検討',
      'MiniBatchKMeansで大規模データを高速処理',
    ],
    relatedArticles: ['dbscan', 'hierarchical-clustering', 'gmm'],
  },
];
