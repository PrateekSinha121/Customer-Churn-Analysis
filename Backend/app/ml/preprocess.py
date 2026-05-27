import pandas as pd
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer

# ✅ STRICT SCHEMA (LOWERCASE)
REQUIRED_COLUMNS = [
    "gender",
    "seniorcitizen",
    "partner",
    "dependents",
    "tenure",
    "phoneservice",
    "multiplelines",
    "internetservice",
    "onlinesecurity",
    "onlinebackup",
    "deviceprotection",
    "techsupport",
    "streamingtv",
    "streamingmovies",
    "contract",
    "paperlessbilling",
    "paymentmethod",
    "monthlycharges",
    "totalcharges"
]

NUMERIC_COLUMNS = [
    "tenure",
    "monthlycharges",
    "totalcharges"
]

CATEGORICAL_COLUMNS = [
    col for col in REQUIRED_COLUMNS if col not in NUMERIC_COLUMNS
]


# ✅ Normalize columns
def normalize_columns(df):
    df.columns = (
        df.columns
        .str.strip()
        .str.replace(" ", "", regex=False)
        .str.lower()
    )
    return df


# ✅ Drop unwanted columns
def drop_unnecessary_columns(df):
    if "customerid" in df.columns:
        df = df.drop(columns=["customerid"])
    return df


# ✅ Clean numeric columns
def clean_numeric(df):
    if "totalcharges" in df.columns:
        df["totalcharges"] = pd.to_numeric(df["totalcharges"], errors="coerce")

    df = df.dropna()
    return df


# ✅ FINAL DATA PREPARATION (USED EVERYWHERE)
def prepare_features(df, require_target=False):
    df = normalize_columns(df)
    df = drop_unnecessary_columns(df)
    df = clean_numeric(df)

    required = REQUIRED_COLUMNS.copy()

    if require_target:
        required.append("churn")

    df_cols = set(df.columns)
    required_set = set(required)

    missing = required_set - df_cols
    extra = df_cols - required_set

    if missing:
        raise ValueError({
            "missing_columns": list(missing),
            "extra_columns": list(extra)
        })

    return df


# ✅ Preprocessor
def build_preprocessor():
    numeric_transformer = StandardScaler()
    categorical_transformer = OneHotEncoder(handle_unknown="ignore")

    preprocessor = ColumnTransformer(
        transformers=[
            ("num", numeric_transformer, NUMERIC_COLUMNS),
            ("cat", categorical_transformer, CATEGORICAL_COLUMNS),
        ]
    )

    return preprocessor