#completely vibe-coded :v

import numpy as np
import pandas as pd
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

# 1. Cargar el dataset (usamos Iris que ya viene en sklearn)
iris = load_iris()

# Lo pasamos a un DataFrame de Pandas como pide la consigna
df = pd.DataFrame(data=iris.data, columns=iris.feature_names)
df['especie'] = iris.target  # Agregamos la columna con la respuesta (0, 1 o 2)

# 2. Convertir los datos de Pandas a matrices de NumPy
# X = todas las columnas menos 'especie' (las medidas de la flor)
X = df.drop('especie', axis=1).to_numpy()
# y = solo la columna 'especie' (la respuesta correcta)
y = df['especie'].to_numpy()

# 3. Dividir los datos: 80% para entrenar, 20% para probar
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 4. Crear y entrenar el modelo (K-Nearest Neighbors)
modelo = KNeighborsClassifier(n_neighbors=3)
modelo.fit(X_train, y_train)  # Aquí es donde "aprende"

# 5. Realizar una predicción y mostrarla por consola
# Inventamos una flor nueva con 4 medidas: [largo sépalo, ancho sépalo, largo pétalo, ancho pétalo]
flor_nueva = np.array([[5.1, 3.5, 1.4, 0.2]])
prediccion = modelo.predict(flor_nueva)

# Traducimos el número (0, 1, 2) al nombre real de la flor
nombre_especie = iris.target_names[prediccion[0]]
print(f"La flor pertenece a la especie: {nombre_especie}")

