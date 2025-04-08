from  pydantic import BaseModel

class ingredient(BaseModel):
    ingredient_name: str
    function: str
    side_effects: str
    skin_type: str