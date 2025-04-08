from fastapi import APIRouter, HTTPException, File, Query, UploadFile
from fastapi.encoders import jsonable_encoder
from schema.schemas import list_serial
from config.database import collection_name
from ingredient import ingredient_set
from cleanup import cleanup_extracted_list
import boto3
import spacy

router = APIRouter()

textract = boto3.client('textract', region_name='ap-south-1')

@router.get("/ingredients/")
async def get_ingredients_by_names(ingredient_names: list[str] = Query(...)):
    try:
        regex_queries = [
            {"ingredient_name": {"$regex": f"^{name}$", "$options": "i"}}
            for name in ingredient_names
        ]

        ingredients = list(collection_name.find({"$or": regex_queries}))

        if not ingredients:
            raise HTTPException(status_code=404, detail="No ingredients found")

        return list_serial(ingredients)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/data_retrieval")
async def get_ingredients_by_list(file: UploadFile = File(...)):
    try:
        nlp = spacy.load("./NER-Model/model-last")

        image_bytes = await file.read()
        response = textract.detect_document_text(Document={"Bytes": image_bytes})

        extracted_text = "\n".join(
            [block["Text"] for block in response["Blocks"] if block["BlockType"] == "LINE"]
        )

        doc = nlp(extracted_text)
        extracted_list = list(doc.ents)

        cleanedup_list = await cleanup_extracted_list(ingredient_set, extracted_list)
        print("Matched Ingredients:", cleanedup_list)

        data = await get_ingredients_by_names(cleanedup_list)
        return jsonable_encoder(data)

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# @router.post("/extract-text/")
# async def extract_text(file: UploadFile = File(...)):
#     nlp = spacy.load("./NER-Model/model-last")
#     image_bytes = await file.read()
#     response = textract.detect_document_text(Document={"Bytes": image_bytes})

#     extracted_text = "\n".join(
#         [block["Text"] for block in response["Blocks"] if block["BlockType"] == "LINE"]
#     )

#     doc = nlp(extracted_text)
#     extracted_list = doc.ents
#     return {"text": extracted_text}
