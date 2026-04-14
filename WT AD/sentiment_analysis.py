import pandas as pd
import nltk
from nltk.tokenize import word_tokenize
from textblob import TextBlob

# Download required data
nltk.download('punkt')
nltk.download('punkt_tab')   # ✅ fix for your error

# Load dataset
df = pd.read_csv(r"C:\Users\Admin\Desktop\WT AD\Covid.csv", encoding='latin1')

# Show columns
print(df.columns)

# Use correct column name
column = 'comment_text'

# Clean data
df = df.dropna(subset=[column])
df[column] = df[column].astype(str)

# Tokenization
df['tokens'] = df[column].apply(word_tokenize)

# Sentiment function
def get_sentiment(text):
    polarity = TextBlob(text).sentiment.polarity
    if polarity > 0:
        return "Positive"
    elif polarity < 0:
        return "Negative"
    else:
        return "Neutral"

# Apply sentiment
df['sentiment'] = df[column].apply(get_sentiment)

# Results
total = len(df)
positive = (df['sentiment'] == "Positive").sum()
negative = (df['sentiment'] == "Negative").sum()
neutral = (df['sentiment'] == "Neutral").sum()

# ✅ Print counts
print("\nCounts:")
print("Positive Count:", positive)
print("Negative Count:", negative)   # ⭐ THIS YOU WANTED
print("Neutral Count:", neutral)

# ✅ Print percentages
print("\nPercentages:")
print("Positive %:", round((positive/total)*100, 2))
print("Negative %:", round((negative/total)*100, 2))   # ⭐ THIS YOU WANTED
print("Neutral %:", round((neutral/total)*100, 2))




#pip install pandas nltk
#python create_cricket_xml.py
#python add_india_team.py
#python sentiment_analysis.py