def estimate_cost(data):

    # ===== GET DATA FROM FRONTEND =====
    length = float(data.get("plotLength", 0))
    breadth = float(data.get("plotBreadth", 0))
    floors = data.get("floors", "G")
    quality = data.get("quality", "Standard")
    city = data.get("city", "India")

    if length == 0 or breadth == 0:
        return {"error": "Invalid plot size"}

    # ===== AREA =====
    plot_area = length * breadth

    # ===== FLOOR MULTIPLIER =====
    floor_mult = {
        "G": 1,
        "G+1": 2,
        "G+2": 3,
        "G+3": 4
    }.get(floors, 1)

    builtup_area = plot_area * floor_mult

    # ===== COST PER SQFT (2026 INDIA REALISTIC) =====
    cost_sqft_map = {
        "Basic": 1800,
        "Standard": 2200,
        "Premium": 3000,
        "Luxury": 4200
    }

    cost_per_sqft = cost_sqft_map.get(quality, 2200)

    # ===== TOTAL COST =====
    total_cost = builtup_area * cost_per_sqft

    # ===== TIMELINE =====
    timeline = floor_mult * 5  # months

    # ===== MATERIAL THUMB RULES =====
    cement_bags = round(builtup_area * 0.45)
    steel_ton = round((builtup_area * 4) / 1000)
    bricks = round(builtup_area * 8)
    sand = round(builtup_area * 1.8)
    aggregate = round(builtup_area * 1.5)

    materials = [
        {"name": "Cement", "quantity": cement_bags, "unit": "bags", "cost": cement_bags * 380},
        {"name": "Steel", "quantity": steel_ton, "unit": "ton", "cost": steel_ton * 60000},
        {"name": "Bricks", "quantity": bricks, "unit": "nos", "cost": bricks * 8},
        {"name": "Sand", "quantity": sand, "unit": "cft", "cost": sand * 60},
        {"name": "Aggregate", "quantity": aggregate, "unit": "cft", "cost": aggregate * 55},
    ]

    # ===== BOQ =====
    boq = [
        *materials,
        {"name": "Foundation", "quantity": 1, "unit": "lot", "cost": round(total_cost * 0.1)},
        {"name": "RCC Work", "quantity": 1, "unit": "lot", "cost": round(total_cost * 0.2)},
        {"name": "Finishing", "quantity": 1, "unit": "lot", "cost": round(total_cost * 0.18)},
        {"name": "Electrical", "quantity": 1, "unit": "lot", "cost": round(total_cost * 0.08)},
        {"name": "Plumbing", "quantity": 1, "unit": "lot", "cost": round(total_cost * 0.07)},
        {"name": "Labour", "quantity": 1, "unit": "lot", "cost": round(total_cost * 0.22)},
    ]

    return {
        "plotArea": plot_area,
        "builtupArea": builtup_area,
        "totalCost": int(total_cost),
        "costPerSqft": cost_per_sqft,
        "timeline": timeline,
        "materials": materials,
        "boq": boq,
        "city": city,
        "quality": quality
    }
