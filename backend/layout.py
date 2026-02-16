def generate_layout(data):

    # safe reading
    length = float(data.get("plotLength", 0))
    breadth = float(data.get("plotBreadth", 0))
    bedrooms = int(data.get("bedrooms", 3))
    bathrooms = int(data.get("bathrooms", 2))
    parking = int(data.get("parking", 1))
    floors = data.get("floors", "G")

    plot_area = length * breadth
    builtup = plot_area * 0.8

    living = round(builtup * 0.22)
    kitchen = round(builtup * 0.12)
    master = round(builtup * 0.18)

    return {
        "plotArea": plot_area,
        "builtup": builtup,
        "living": living,
        "kitchen": kitchen,
        "master": master,
        "bedrooms": bedrooms,
        "bathrooms": bathrooms,
        "parking": parking,
        "floors": floors,
        "aiInsights":[
            "Kitchen best in South-East (Vastu)",
            "Living room should face entrance",
            "Keep staircase near center",
            "Avoid toilet in North-East",
            "Ensure cross ventilation"
        ]
    }
