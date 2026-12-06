"""12 件商品的上架文字（CF 標題、說明、標籤）與 Adobe Stock 用的圖樣描述。
文字來源：docs/06-listing-copy.md；這裡是給腳本讀的版本，改文案時兩邊一起改。
"""
AI = "Created with AI assistance."

KITS = {
    "valentine": {
        "name": "Valentine",
        "pattern_title": "Valentine Seamless Pattern Digital Paper – Hearts, Roses, Love Letters & Lovebirds",
        "pattern_desc": "10 seamless Valentine's Day patterns in blush, cream and wine tones. Hearts, tulips, roses, love letters, bows, cupcakes, macarons and little birds. 3600×3600 px JPG, 300 DPI (12×12 in). Great for scrapbooking, card making, gift wrap, planners and backgrounds. " + AI,
        "pattern_tags": "valentine digital paper, seamless pattern, heart pattern, valentines day background, love pattern, pink digital paper, scrapbook paper, rose pattern, lovebirds, cute valentine, gift wrap pattern, card making, romantic pattern, blush pink, cupcake pattern",
        "clip_n": 15, "clip_title": "Valentine Clipart Bundle – 15 Cute PNG & SVG Elements + Printable Sticker Sheet",
        "clip_items": "hearts, tulips, roses, love letters, bows, cupcakes, macarons and lovebirds",
        "clip_tags": "valentine clipart, heart clipart, valentine png, valentine svg, love clipart, printable stickers, planner stickers, cute clipart, valentine sticker sheet, lovebirds clipart, cupcake clipart, rose clipart, kids valentine, card making, scrapbook elements",
        "col_title": "Valentine Coloring Pages for Kids – 10 Bold and Easy Printable Pages",
        "col_items": "hearts, tulips, roses, love letters, cupcakes and little birds",
        "col_tags": "valentine coloring pages, kids coloring pages, bold and easy coloring, toddler coloring, printable coloring pages, valentines day activity, heart coloring page, classroom valentine, preschool printable, simple coloring pages, coloring sheets, kids activity, valentine printable, love coloring, easy coloring",
        "stock_subject": "Valentine hearts and roses",
        "stock_kw": "valentine, valentines day, heart, love, romantic, rose, tulip, love letter, lovebird, bird, cupcake, macaron, bow, pink, red, february, wedding, cute, holiday, celebration",
        "stock_picks": {"01-blush": "blush pink", "03-wine": "dark wine red", "06-tiny": "blush pink", "07-cream-big": "cream", "09-butter": "butter yellow"},
    },
    "spring": {
        "name": "Spring",
        "pattern_title": "Spring Floral Seamless Pattern Digital Paper – Daisies, Blossoms, Bees & Butterflies",
        "pattern_desc": "10 seamless spring patterns in soft cream, sage, sky and lilac. Daisies, bellflowers, poppies, cherry blossoms, leaves, eucalyptus, bees, butterflies and little bouquets. 3600×3600 px JPG, 300 DPI (12×12 in). Great for scrapbooking, spring and Easter crafts, stationery and backgrounds. " + AI,
        "pattern_tags": "spring digital paper, floral seamless pattern, daisy pattern, cherry blossom pattern, bee pattern, butterfly pattern, pastel floral, spring background, scrapbook paper, easter digital paper, botanical pattern, wildflower pattern, sage green, nursery pattern, cute floral",
        "clip_n": 12, "clip_title": "Spring Flower Clipart Bundle – 12 PNG & SVG Elements + Printable Sticker Sheet",
        "clip_items": "daisies, bellflowers, poppies, cherry blossoms, leaves, eucalyptus, bees, butterflies and bouquets",
        "clip_tags": "spring clipart, flower clipart, bee clipart, butterfly clipart, daisy png, cherry blossom clipart, floral svg, printable stickers, planner stickers, easter clipart, botanical clipart, pastel clipart, nursery clipart, cute flowers, garden clipart",
        "col_title": "Spring Coloring Pages for Kids – 10 Bold and Easy Printable Pages",
        "col_items": "daisies, poppies, cherry blossoms, bees, butterflies and bouquets",
        "col_tags": "spring coloring pages, flower coloring pages, bee coloring page, butterfly coloring page, easter activity, preschool spring, toddler coloring, bold and easy coloring, garden coloring, kids printable, classroom spring, simple coloring pages, coloring sheets, nature coloring, spring printable",
        "stock_subject": "Spring daisy and bee",
        "stock_kw": "spring, floral, flower, daisy, cherry blossom, blossom, bee, butterfly, leaf, eucalyptus, botanical, garden, pastel, nature, bouquet, wildflower, easter, cute, fresh, bloom",
        "stock_picks": {"01-cream": "cream", "02-sage": "sage green", "03-sky": "light blue", "06-tiny": "cream", "07-big": "sage green"},
    },
    "stpatrick": {
        "name": "St. Patrick's",
        "pattern_title": "St. Patrick's Day Seamless Pattern Digital Paper – Shamrocks, Rainbows, Gold Coins & Horseshoes",
        "pattern_desc": "10 seamless St. Patrick's Day patterns in cream, mint, gold and forest green. Shamrocks, four-leaf clovers, rainbows, gold coins, pots of gold, horseshoes, green hats and bows. 3600×3600 px JPG, 300 DPI (12×12 in). Great for scrapbooking, cards, party printables and backgrounds. " + AI,
        "pattern_tags": "st patricks day digital paper, shamrock pattern, seamless pattern, clover pattern, lucky pattern, green digital paper, rainbow pattern, gold coins, irish pattern, four leaf clover, scrapbook paper, party printable, spring pattern, horseshoe, gift wrap pattern",
        "clip_n": 12, "clip_title": "St. Patrick's Day Clipart Bundle – 12 PNG & SVG Elements + Printable Sticker Sheet",
        "clip_items": "shamrocks, four-leaf clovers, rainbows, gold coins, a pot of gold, a horseshoe, a green hat and a bow",
        "clip_tags": "st patricks clipart, shamrock clipart, clover png, rainbow clipart, pot of gold clipart, lucky clipart, shamrock svg, printable stickers, planner stickers, irish clipart, green clipart, kids crafts, classroom printable, cute clipart, card making",
        "col_title": "St. Patrick's Day Coloring Pages for Kids – 10 Bold and Easy Printable Pages",
        "col_items": "shamrocks, clovers, rainbows, a pot of gold, a horseshoe and a lucky hat",
        "col_tags": "st patricks coloring pages, shamrock coloring page, rainbow coloring page, kids coloring pages, bold and easy coloring, toddler coloring, preschool printable, classroom activity, march printable, simple coloring pages, coloring sheets, lucky coloring, kids activity, irish coloring, easy coloring",
        "stock_subject": "St Patricks Day shamrock",
        "stock_kw": "st patricks day, shamrock, clover, four leaf clover, lucky, luck, irish, ireland, green, rainbow, gold, coin, pot of gold, horseshoe, hat, march, holiday, celebration, festive, cute",
        "stock_picks": {"01-cream": "cream", "03-forest": "dark green", "05-gold": "light gold", "07-big": "mint green", "09-sky": "light blue"},
    },
    "easter": {
        "name": "Easter",
        "pattern_title": "Easter Seamless Pattern Digital Paper – Eggs, Bunnies, Chicks & Carrots in Pastel",
        "pattern_desc": "10 seamless pastel Easter patterns in blush, mint, sky, butter and lilac. Decorated eggs, bunnies, hatching chicks, carrots, baskets, daisies, tulips and confetti. 3600×3600 px JPG, 300 DPI (12×12 in). Great for scrapbooking, cards, egg hunt printables, gift wrap and backgrounds. " + AI,
        "pattern_tags": "easter digital paper, easter pattern, seamless pattern, easter egg pattern, bunny pattern, pastel digital paper, chick pattern, spring pattern, scrapbook paper, easter background, carrot pattern, nursery pattern, gift wrap pattern, cute easter, card making",
        "clip_n": 12, "clip_title": "Easter Clipart Bundle – 12 Cute PNG & SVG Elements + Printable Sticker Sheet",
        "clip_items": "decorated eggs, bunnies, a hatching chick, a carrot, a basket, a daisy, a tulip and confetti",
        "clip_tags": "easter clipart, bunny clipart, easter egg png, chick clipart, easter svg, carrot clipart, easter basket clipart, printable stickers, planner stickers, pastel clipart, spring clipart, kids easter, cute clipart, card making, nursery clipart",
        "col_title": "Easter Coloring Pages for Kids – 10 Bold and Easy Printable Pages",
        "col_items": "bunnies, Easter eggs, a hatching chick, a basket, a carrot and spring flowers",
        "col_tags": "easter coloring pages, bunny coloring page, easter egg coloring, chick coloring page, kids coloring pages, bold and easy coloring, toddler coloring, preschool easter, classroom activity, egg hunt activity, simple coloring pages, coloring sheets, spring coloring, kids printable, easy coloring",
        "stock_subject": "Easter egg and bunny",
        "stock_kw": "easter, easter egg, egg, bunny, rabbit, chick, carrot, basket, spring, pastel, tulip, daisy, holiday, april, cute, kids, celebration, festive, nursery, sweet",
        "stock_picks": {"01-blush": "blush pink", "03-sky": "light blue", "05-lilac": "lilac", "06-tiny": "cream", "07-big": "mint green"},
    },
}
STOCK_COMMON = "seamless, pattern, repeat, background, texture, wallpaper, textile, fabric, wrapping paper, digital paper, scrapbook, print, decoration, illustration, flat, design, endless, backdrop"


def products():
    """回傳 12 件商品：(資料夾名, 類型, 標題, 說明, 標籤)。"""
    out = []
    for key, k in KITS.items():
        n = k["name"]
        out.append((f"{key}-patterns", "patterns", k["pattern_title"], k["pattern_desc"], k["pattern_tags"]))
        out.append((f"{key}-clipart", "clipart", k["clip_title"],
                    f"{k['clip_n']} hand-drawn-style {n} elements: {k['clip_items']}. Transparent PNG (300 DPI, about 3000 px) and SVG, plus a US Letter printable sticker sheet. {AI}",
                    k["clip_tags"]))
        out.append((f"{key}-coloring", "coloring", k["col_title"],
                    f"10 printable {n} coloring pages with thick, simple outlines for toddlers and young kids: {k['col_items']}. US Letter, 300 DPI, PDF + PNG. {AI}",
                    k["col_tags"]))
    return out
