import glob, os
from PIL import Image, ImageOps
from prep_full import levels, D, OUT
N = {
 'y20_pencil':'1v7PT1CY','y20_jug':'1NkRv3JR','y20_pumpk':'14GD_7o3','y20_sang':'1MXqk9f1','y20_oilriver':'14j7i24f',
 'y21_kettle':'12k-gntv','y21_pastel':'1oh4QQf-','y21_scale':'1L4QDUqj','y21_spiral':'1iZLr2Ix','y21_magenta':'1dBn6ia1',
 'y21_pinwheel':'1flJy3Jl','y21_albers':'1mbjhYhQ','y21_beetles':'1f2FqwI9','y21_eraser':'1A4PjkVU',
 'y22_postcrossman':'1t6r8afp','y23_pond':'1DgrT9I6','y23_pondselfie':'1UAxc6Tj','y23_reeds':'1639L9dp','y23_boots':'1WvaVqxa','y23_tools':'1Mzun5f5',
 'y24_caffeine':'1Z7mRT2c','y24_bus':'1_itEhcq','y24_brick':'1Jz43Jka','y24_mcd':'1PPDZEfk','y24_ramen':'19S4lD2g','y24_yakuza':'1vTBrxXB',
 'y24_saules':'1i6FvQex','y24_dent1':'1_ZEFleQ','y24_dent2':'1pm1FeGJ','y24_dent3':'1otOVNmp','y24_night':'1fLZY7Rx','y24_shelf':'1M7rpKZa',
 'y25_wed1':'1cysUh7G','y25_wed2':'1WGl1Hxj','y25_wed3':'1cphutFp','y25_ferry':'1nwT-GHg','y25_espresso':'1NiFBRxI','y25_costa':'175PB6rb','y25_grinder':'1QkpG7g_',
 'y25_bfcover':'1pmZxGbo','y25_bflv_ink':'1ro2gFaq','y25_bflv':'1Fow7rlH','y25_bfus_ink':'1ac3MXUj','y25_bfus_cat':'1FVdO3zE','y25_bfus':'12k51WOa',
 'y25_bfcuba':'1DnRbZI0','y25_bfeng':'1KOUBL50','y25_bfspain_ink':'1wjlnbqR','y25_bfchina_ink':'1vW8AFHx','y25_blue1':'1whrab8f','y25_desk':'1OB3xrtV',
 'y25_croiss1':'1VHItTIR','y25_croiss2':'1AT5lrK9','y25_ptrain1':'1beWW304','y25_ptrain2':'1hWHB_5p',
 'y26_hard':'1LxsePb9','y26_why':'1CG9Tyop','y26_brodsky':'1zHUklnR','y26_noses':'1Jg-H7NK','y26_flower':'1qZRgzxv','y26_music':'1RpPaKuG',
 'y26_fence':'1Lwl_0P-','y26_roadworks':'1K4TSfBU','y26_ducks':'19JsRotj','y26_cam1':'1VUXvxhO','y26_cam2':'1XxFJpqb','y26_blue2':'1r4Gqqcr',
 'y26_pwin1':'1o7HyNJJ','y26_pwin2':'1k-gQNKB','y26_seven':'1aRsV9qc','y26_facade':'1xQYqZO9','y26_mascaron':'1LsLv7YL','y26_toast':'1GLVwnkQ','y26_fancy':'1e5vAR-f',
 'tram_stop':'11kw2wVx',
}
NOFIX = {'y23_pondselfie','y26_facade','y24_bus'}
files = glob.glob(D + '*.jpg')
for name, p in N.items():
    f = [x for x in files if os.path.basename(x).startswith(p)][0]
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    if name not in NOFIX: im = levels(im, 0.4, 99.6)
    im.thumbnail((3000, 3000), Image.LANCZOS)
    im.save(OUT + name + '.jpg', quality=90)
from PIL import ImageDraw
S = 200; names = list(N); cols = 12
sheet = Image.new('RGB', (S * cols, (S + 14) * ((len(names) + cols - 1) // cols)), 'white'); d = ImageDraw.Draw(sheet)
for k, n in enumerate(names):
    im = Image.open(OUT + n + '.jpg'); im.thumbnail((S - 6, S - 6))
    x, y = (k % cols) * S, (k // cols) * (S + 14)
    sheet.paste(im, (x, y)); d.text((x + 2, y + S - 2), n, fill='black')
sheet.save('/tmp/claude-0/s/125358087111/scratchpad/prepnew.jpg', quality=80)
print(len(N))
