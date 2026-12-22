import random

from datasets.names import male_names, female_names, last_names
from datasets.locations import locations


def generate_user():

    gender = random.choice(["male", "female"])

    if gender == "male":
        first_name = random.choice(male_names)
    else:
        first_name = random.choice(female_names)

    last_name = random.choice(last_names)

    age = random.randint(18, 65)

    country = random.choice(list(locations.keys()))

    city = random.choice(locations[country])

    user = {
        "first_name": first_name,
        "last_name": last_name,
        "age": age,
        "gender": gender,
        "country": country,
        "city": city
    }

    return user