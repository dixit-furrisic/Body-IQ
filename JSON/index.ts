export const stepsJson = [
    {
        "id": "age",
        "type": "slider",
        "title": "Your Age",
        "description": "Indicate your age by selecting an option below.",
        "min": 18,
        "max": 80,
        "unit": "years"
    },
    {
        "id": "gender",
        "type": "selection",
        "title": "Your Gender",
        "description": "Select your gender to personalize your experience.",
        "options": ["Male", "Female", "Other"]
    },
    {
        "id": "height",
        "type": "slider-image",
        "title": "Your Height",
        "description": "We use your height to personalize your fitness and nutrition plan.",
        "units": ["cm", "ft"],
        "image": "https://example.com/avatar-female.png"

    },
    {
        "id": "weight",
        "type": "slider",
        "title": "Your Weight",
        "description": "We use your weight to tailor your fitness and nutrition plan.",
        "units": ["kg", "lbs"]
    },
    {
        "id": "goal",
        "type": "selection-input",
        "title": "Goal Selection",
        "description": "Select your primary goal from the available options.",
        "options": ["Fat Loss", "Muscle Gain", "Recomp", "General Wellness", "Other"]
    },
    {
        "id": "training",
        "type": "multi-selection",
        "title": "Training Type",
        "description": "Select the type of training that suits your needs.",
        "options": ["Bodybuilding", "Powerlifting", "CrossFit", "Hyrox", "Running", "Cycling", "Team Sports", "Combat", "Rehab", "Just Starting", "Other"]
    }
]