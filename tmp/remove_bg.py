from PIL import Image
import os

def make_transparent(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()
    
    newData = []
    for item in datas:
        # Calculate brightness (approximate)
        avg = (item[0] + item[1] + item[2]) / 3
        # If it's very dark, make it transparent
        # We can use a threshold or a gradient alpha
        if avg < 30:
            newData.append((item[0], item[1], item[2], int(avg * 255 / 100))) # Fade out dark pixels
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(output_path, "PNG")
    print(f"Saved transparent image to {output_path}")

# Run for the specific asset
make_transparent('public/ai_blueprint_screen.png', 'public/ai_blueprint_proper.png')
