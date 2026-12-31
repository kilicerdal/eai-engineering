"""Write the client catalog without repeating field names in each route bundle."""

import json


def catalog_source(name, books):
    authors = list(dict.fromkeys(book["author"] for book in books))
    genres = list(dict.fromkeys(book["genre"] for book in books))

    def encode(value):
        return json.dumps(value, ensure_ascii=False)

    rows = [
        encode([book["id"], book["title"], authors.index(book["author"]),
                genres.index(book["genre"]), book["note"]])
        for book in books
    ]
    return (
        "// Generated catalog. Each row contains id, title, author index, genre index and note.\n"
        f"const authors = {encode(authors)} as const;\n"
        f"const genres = {encode(genres)} as const;\n"
        "const rows = [\n  " + ",\n  ".join(rows) + "\n] as const;\n\n"
        f"export const {name} = rows.map(([id, title, author, genre, note]) =>\n"
        "  ({id, title, author: authors[author], genre: genres[genre], note} as const));\n"
    )
