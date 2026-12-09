from datetime import date
from typing import Optional

from pydantic import BaseModel, ConfigDict


class ProductBase(BaseModel):
    name: str
    calories_100g: Optional[int] = None  # produkty z OFF bywają bez kcal
    protein_100g: float
    carbs_100g: float
    fat_100g: float


class ProductOut(ProductBase):
    id: int
    is_approved: bool

    model_config = ConfigDict(from_attributes=True)


class LogEntryCreate(BaseModel):
    user_email: str
    entry_date: Optional[date] = None  # dzień wybrany w dzienniku; brak = dzisiaj
    product_name: str
    calories_100g: Optional[int] = None
    protein_100g: float
    carbs_100g: float
    fat_100g: float
    meal_type: str
    weight_g: int