from datetime import date
from typing import Literal, Optional

from pydantic import BaseModel, Field, field_validator

Priority = Literal["Low", "Medium", "High"]
Status = Literal["Todo", "In-Progress", "Done"]


class TaskIn(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str = Field(default="", max_length=2000)
    priority: Priority = "Medium"
    status: Status = "Todo"
    due_date: Optional[date] = None

    @field_validator("title")
    @classmethod
    def not_blank(cls, value):
        if not value.strip():
            raise ValueError("title must not be blank")
        return value.strip()


class TaskUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=2000)
    priority: Optional[Priority] = None
    status: Optional[Status] = None
    due_date: Optional[date] = None


class TaskOut(TaskIn):
    id: int
