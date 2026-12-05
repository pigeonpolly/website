"""Prep Drive originals for the full book: crop to the artwork (keep sketchbooks), gentle levels."""
import sys
sys.path.insert(0, '/home/user/website/artbooks/persimmon')
from PIL import Image, ImageOps
import numpy as np
from PIL import ImageEnhance

D = '/tmp/claude-0/s/125358087111/scratchpad/drive/'
OUT = '/tmp/claude-0/s/125358087111/scratchpad/ab/prep/'

def levels(im, lo=0.6, hi=99.4):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    out = np.empty_like(a)
    for c in range(3):
        l, h = np.percentile(a[..., c], [lo, hi])
        out[..., c] = (a[..., c] - l) / max(h - l, 1) * 255
    return ImageEnhance.Color(Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))).enhance(1.05)

J = {  # name: (drive id, crop box in original px or None, levels?)
 # 2019
 'y19_day3': ('17vlZzy-Wn_LzYeAXt-h1c8w8FAJsre9w', None, True),
 'y19_pyramid': ('1peQzjBKXv-L1TLT1Z2Kq9586O12snOko', (85, 585, 915, 1195), True),
 'y19_cubes': ('1A8jbrKF8WvOiggwUQHXaFQQWcfuvTNru', None, True),
 'y19_spheres': ('1PlTY6D9gN9pmKEGsmgrpHifaqJdo4d18', None, True),
 'y19_work': ('1HYGGw0T0NKP1szjLLINsWj4NfV4cgizm', None, True),
 'y19_life': ('1imyJqJdS0FOkkIVKWuak3tbAQiMdveng', None, False),
 # 2020
 'y20_astronaut': ('1RSn14y6itCMtD_CfdncZdJOnFcNYUjeP', None, True),
 'y20_yoda': ('1ZtYMQzcUpeyFtB5wqG1cIyk-PqAMnMFi', (764, 848, 2495, 3535), True),
 'y20_lilac': ('14fwuY2Sw-LDb7eJoF_LosY3TqD2odfqP', None, True),
 'y20_books': ('16Zz1vm4rCUxkUafuEol1-ADptvUOvZTn', None, True),
 'y20_bottle': ('1iaPn_sCax7J-JCIGZQ8TQxXsf6MBsUCO', None, False),
 'y20_wine': ('1r0KoTigh7dd2LZqZ6n-sRh5QvBQqRS2L', (404, 751, 2687, 3616), True),
 'y20_koi': ('1V1yruWn2DJNhiI5bQVZsyEVtEY8003X0', None, True),
 'y20_mucha': ('1fb8JZL_lVnR1jnH091de4UtfQmtj6Nvx', None, True),
 'y20_blackcat': ('1hTFFDKcs8KSfDgE-64dUuif4s2D0xTiz', (235, 392, 2198, 2198), True),
 'y20_still': ('1k_2h8FNJX2Zag3BCmRPdY_3FAjdRQnLi', (157, 455, 2905, 2763), True),
 'y20_jam': ('1WE9W3W6spxXsrTJ0opbRUrXZ5fp6rzde', (0, 345, 3024, 2669), True),
 'y20_impasto': ('1opbCUCLEctvqhqWCkTVFsPUj-MNjJd5E', (580, 235, 2950, 2873), True),
 'y20_hollow': ('1xYUnTFTOKU8QpuXsbPq7dCHyMLoLcQha', (377, 31, 2795, 2795), True),
 'y20_tools': ('1NPJtB94k9Vr8g5PWZo6tYVP4ICWZRiUj', None, True),
 'y20_star': ('1pzMYlKjFv6E_ok64-jx7H-txBbD3lzix', None, False),
 'y20_shark': ('1YA75pZPBDKULW2SgguYAs5F2_tpHS7DA', None, False),
 'y20_witch': ('1LX8gPCRoZ9wm0iZ3BN5v5GTg_dfS_7WV', None, True),
 'y20_tree': ('1H2GV27sNl-SQMmJsODBKQ93p_qYR1nyy', None, True),
 'y20_bee': ('1W2cdn3C91bdsAmQiqRQyk_Ot-uqvsXmh', None, True),
 'y20_baubles': ('1xM2WWTOYATKVwvG85AjunJ5N8d73ZZB-', (539, 162, 2402, 2464), True),
 'y20_beetle': ('1Bl2JXad2wrFwkhFyuwjRqBmOq6MqYimk', None, True),
 'y20_rhino': ('1R8aDXDrlhLuFUdBMzyagdxeW0NmYdqqd', None, True),
 # 2021
 'y21_orchid': ('1eJTFZ4yET6ZqXgyuCpwDcSvy6GNsbSKv', (293, 556, 2858, 3737), True),
 'y21_girl': ('1zQFKHSYS0uCLEDUhwD7s4LCZLDLHeM7H', None, False),
 'y21_splatter': ('14drvkQcA_eQfC36IXBJyVIj71f_sm2qH', None, True),
 'y21_crow': ('1maGwo0J3Bh8AuHTytqwkjk8q3M37ugal', (659, 0, 2711, 3377), True),
 'y21_cafe': ('17Zyrvxs1xuhCMkk42NRTbDgzZ5d22sop', None, True),
 'y21_sink': ('1NfOcLRQzkLDdDIND9z8PF1K0oT_Q6MUy', None, True),
 'y21_sq_col': ('1OikOf998yy7lHH1i_RGD3eCXcE3KJPeg', None, True),
 'y21_sq_grey': ('1cW9z5DY3GSrtrE1mdD_SioWHsbgK_W8Q', None, True),
 'y21_sq_bold': ('1ub-r1KGASWnEx-aVg7d2KasHlNzOpXvW', None, True),
 'y21_venice': ('1ER86Q52__FyAr3g_KacZElJ0Nv4SM5ke', None, True),
 'y21_mount': ('1VzNhSMqaLxtXwQKfefoqHCeHMaDs-rzF', None, False),
 'y21_budgie': ('1nFp2tKWCtm2wl0QQP0EHqgkzwU480dmV', None, False),
 'y21_eyes': ('1qKbtdS7XJRX3AiMDqDuctF79Dzob-5iK', None, True),
 'y21_face': ('1k6jXSei8CtxiasEBP6XSlKhbfvRqjZBE', None, True),
 'y21_beetle': ('1p95k__NdManyKJ8QKpVD6lxIw5Uz8Xvw', None, False),
 'y21_pbj': ('1c3Yi9ysw-jbRBwd1e7P7IE5eNW6xwMyy', None, False),
 'y21_snail': ('1m6NYKEpHhTd6QlTpbDJYYhZS_6WsOtUk', None, True),
 'y21_skel': ('1afJ2HuLUfc8f6a20MBpBr0lOT7Rx-qdZ', None, False),
 'y21_kraken': ('1E0NaxOjiFXSz_7ZqyV42VPD9z4YONXLX', None, True),
 'y21_whitecat': ('16QJHv-km7A5QXvBSboGoKWck48daEVP4', None, True),
 'y21_jars': ('1ChoER22zbeKwg2vvZaCCqbX9my9UDbpm', None, True),
 'y21_fire': ('1skgrEehqdLaVA3HoDAsDYZQvH110lL4B', None, False),
 'y21_cards': ('1H2gfVP-Hb7r8siRpn7cHqgcTb6lSbpGn', None, True),
 'y21_winter': ('1-qBMHM3NsS5QWZq2oeetWtp08pCOO094', None, True),
 'y21_farm': ('1FR_dr3Mm--xaVH2Y51eJ3rmE3BWhHKKK', None, True),
 'y21_bun': ('1MHFYNvrd9s8fGrWWALua1QPEJ_Y-_Z5z', None, True),
 'y21_lantern': ('1CaCsCUmyjrSTBDD2uAlp6ERTATAPCiG7', None, True),
 'y21_swatch': ('10fIRO-MwwCMxBF8jySWmOstRe-ZiiI-q', None, True),
 # 2022
 'polly2019_hi': ('1inNxbu_CdcPPN9jPqDhyktPOjKQ_u5cG', None, False),
 'y22_cats': ('1Uw5SFbY1FaaMc-54eNfch80Q0YRVKQ1n', None, True),
 'y22_desk': ('1RVteaNJRXVQFo8CqYK80ilA9PBW3iFm8', None, True),
 'y22_castle': ('1Vihvx1cSGt8tftlVIUtYsxnam0pVWdgP', None, False),
 'y22_notes': ('1dfeyOgayzHvm4n2e3Cralmbgv5wnQyfq', None, False),
 'y22_sunset': ('11C7-yJT1heG2Qccv7VrMiHW3SVq_qHxE', None, True),
 'y22_jack': ('102HlTr1eR5REwskNLn4hSkPYDGCsLYoU', None, False),
 # 2023-2026
 'y23_ink': ('12MTOv7q_o5PNMk1Mz0iH0PVr0FxCI0ZJ', None, True),
 'y23_pumpkin': ('11F7qFBox6u2R96WUVIbyTvRBcMDGFBRE', None, True),
 'y23_caffeine': ('124DlC5otUHrdeSo6ABI0m8FKRvbE_hKn', None, True),
 'y24_shop': ('11VAqsPetpnyumJOdKlqY-IQmm-CZI7Da', None, True),
 'y25_laundry': ('11lVw5Es5Vb7Pqsw8gvQFjWO9sj_inl_o', None, True),
 'y25_cafebook': ('10XsDHa9pN61XlaGE5zVDJVsnFh1Vt1dB', None, True),
 'y26_nytable': ('11vyi10LCY35JfIxnYF3ZbK1fxfJ0kBqB', None, True),
 'y26_accordion': ('10ys7c4pXGvDY_zuRt7pF-CkE-9lQAWJE', None, True),
 'y26_rich': ('129zyFg5rMrlheIeRSGdT7WvJ9DKDzSLn', None, True),
 'y26_desk': ('10fCPV1U3nthPlhlCFFTwkj-UUYkZj-Fr', None, True),
 'y26_redhair': ('1-8YcfoW1D4XXkz2zb2_hfxrmtkL8G2DO', None, True),
 'y26_frog': ('10m9MI9Gmi6JKwJE-bm8U_PpuV6SLUBw6', None, True),
 'y26_apple': ('11VNpxi7zSsGO0TcaWE-KZ52avw21PPuD', None, True),
 'y26_boots': ('1mp1wF9Gp3-xVUsseOLJrwOjPOIj8B1R1', None, True),
 'y26_person': ('1O_5xju6lET2LE9LdzupmoLZVEDeBoWmF', None, True),
 'y26_smoke': ('1QPDVvuGWehKNnnMvz0dqM1we1rYYy95n', None, True),
 'y26_plein': ('1CR00_R3xcCUa5x2SrKj6FP4_xbEq94Jb', None, True),
 'goat_lineall': ('1evmJ3TxXNmema4za-cYH7k6ZJBF8Vaz1', None, True),
}

if __name__ == '__main__':
    for name, (i, box, fix) in J.items():
        im = ImageOps.exif_transpose(Image.open(D + i + '.jpg')).convert('RGB')
        if box: im = im.crop(box)
        if fix: im = levels(im)
        im.thumbnail((2600, 2600), Image.LANCZOS)
        im.save(OUT + name + '.jpg', quality=88)
    # contact sheet for checking crops
    from PIL import ImageDraw
    S = 220; names = list(J); cols = 10
    sheet = Image.new('RGB', (S * cols, (S + 16) * ((len(names) + cols - 1) // cols)), 'white'); d = ImageDraw.Draw(sheet)
    for k, n in enumerate(names):
        im = Image.open(OUT + n + '.jpg'); im.thumbnail((S - 6, S - 6))
        x, y = (k % cols) * S, (k // cols) * (S + 16)
        sheet.paste(im, (x, y)); d.text((x + 2, y + S - 2), n, fill='black')
    sheet.save('/tmp/claude-0/s/125358087111/scratchpad/prepcheck.jpg', quality=80)
    print(len(J))
