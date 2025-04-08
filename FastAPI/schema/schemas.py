def individual_serial(ingredient) -> dict:
    return {
        "id" : str(ingredient["_id"]),
        "name" : ingredient["ingredient_name"],
        "function" : ingredient["function"],
        "side_effects" : ingredient["side_effects"],
        "skin_type" : ingredient["skin_type"]
    }

def list_serial(ingredients):
    if isinstance(ingredients, dict):  # Handle single document case
        return individual_serial(ingredients)
    return [individual_serial(ingredient) for ingredient in ingredients]  

