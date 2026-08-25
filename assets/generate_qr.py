import qrcode
from qrcode.constants import ERROR_CORRECT_M

# 占位联系人二维码（MECARD）。请替换为你真实的微信二维码截图：
# 微信 -> 我 -> 二维码名片 -> 截图保存为 assets/wechat-qr.png
text = "MECARD:N:向晚公寓租赁;TEL:13800000000;NOTE:公寓租赁咨询，微信搜一搜「向晚公寓」;;"

qr = qrcode.QRCode(
    version=None,
    error_correction=ERROR_CORRECT_M,
    box_size=10,
    border=3,
)
qr.add_data(text)
qr.make(fit=True)

img = qr.make_image(fill_color="#0f172a", back_color="white")
out = "D:/workbuddy/2026-08-25-18-50-23/xiangwan-apartment/assets/wechat-qr.png"
img.save(out)
print("saved", out, img.size)
