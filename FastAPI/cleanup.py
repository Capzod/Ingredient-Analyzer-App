from fuzzywuzzy import fuzz

async def cleanup_extracted_list(ingredient_set, extracted_list):
    retrieve_list = []
    for i in extracted_list:
        i_str = str(i).lower()
        if i_str in ingredient_set:
            retrieve_list.append(i_str)
        elif i:
            similarity = []
            for k in ingredient_set:
                similarity.append(
                    fuzz.ratio(i_str,k)
                )
            if max(similarity)>80:   
                retrieve_list.append(list(ingredient_set)[similarity.index(max(similarity))])
    return retrieve_list