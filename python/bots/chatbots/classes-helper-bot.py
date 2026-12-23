import random
from datetime import datetime
ahora = datetime.now()
fecha = ahora.strftime("%d/%m/%Y")
hora = ahora.strftime("%H:%M")
possibleSchedule = ["Matematicas", "Aritmetica", "Programación, Ciencias Sociales I", "Introducción a la IA", "Programación Web"]
schedule=random.sample(possibleSchedule,3)
possibleBooks= ["1984", "HTML & CSS", "JavaScript", "Java", "SQL", "Software"]
bibliography= random.sample(possibleBooks, 3)
print("Hola y Bienvenido/Hello and Welcome")
print("Ingrese su nombre/Enter your name")
nombre = input().strip()

print("Por favor seleccione el idioma que desee usar:/Please select the language that you prefer:")
print("Escriba 'es' para español/ Write 'en' for english.")
language = input().strip().lower()

while language not in ("es", "en"):
    print("Error:")
    print("Escriba 'es' para Español/Input 'en' for English")
    language = input().strip().lower()

if language == "en":
    status = ""
    while "exit" not in status:
        print(f"You chose english, {nombre}. To start please tell us what do you need. You can check current schedule, ask for bibliography or just wave!")
        query = input().strip().lower()

        if "sched" in query:
            print(f"For the day {fecha} at {hora}. {nombre}'s current schedule:")
            print(schedule)
        elif "bibl" in query or "book" in query:
            print(f"Available bibliography today ({fecha}) for {nombre}'s courses:")
            print(bibliography)
        else:
            print("Couldn't understand your query, sorry.")

        
        print("Enter 'exit' to exit or anything else to ask something else:")
        status = input().strip().lower()

elif language == "es":
    status = ""
    while "salir" not in status:
        print(f"Elegiste español, {nombre}. Para comenzar, por favor dinos qué necesitas. Puedes ver tu horario, pedir bibliografía o saludar")
        query = input().strip().lower()

        if "hora" in query:
            print(f"El horario de {nombre} el día {fecha} a las {hora}/s:")
            print(schedule)
        elif "bibl" in query or "lib" in query:
            print(f"Libros disponibles para {nombre} el día {fecha}:")
            print(bibliography)
        else:
            print(f"Lo sentimos, {nombre}. No pudimos entender tu problema.")

        print("Ingrese 'salir' para salir o cualquier otra cosa para continuar:")
        status = input().strip().lower()
