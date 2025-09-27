import base64

# Load the profile image
try:
    with open("WhatsApp-Image-2025-09-27-at-08.36.59.jpg", "rb") as f:
        image_data = f.read()
    image_base64 = base64.b64encode(image_data).decode('utf-8')
    print(f"Image loaded successfully. Base64 length: {len(image_base64)}")
except Exception as e:
    print(f"Error loading image: {e}")
    image_base64 = None

# Color palette from the provided link
color_palette = {
    "dark_navy": "#000814",     # Deep dark navy
    "navy": "#001D3D",          # Navy blue
    "blue": "#003566",          # Medium blue
    "gold": "#FFC300",          # Bright gold/yellow
    "light_gold": "#FFD60A"     # Light gold/yellow
}

print("Color palette:")
for name, hex_code in color_palette.items():
    print(f"{name}: {hex_code}")