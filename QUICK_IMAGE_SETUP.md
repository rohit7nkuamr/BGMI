# 🚀 Quick Image Setup - 3 Steps!

## ✅ Your Code is Ready!

The app now automatically:
- ✅ Tries `.jpg`, `.jpeg`, and `.png` formats
- ✅ Falls back to gradient if no image found
- ✅ Works with any square image

---

## 📸 3-Step Setup

### **Step 1: Create Folder**
```bash
mkdir public/maps
```

### **Step 2: Add Images**
Place your map images in `public/maps/`:
- `erangel.jpg` (or .png)
- `miramar.jpg`
- `sanhok.jpg`
- `vikendi.jpg`
- `livik.jpg`

### **Step 3: Test**
```bash
npm run dev
```

Visit: `http://localhost:5173/map/erangel`

**That's it!** 🎉

---

## 🔍 Where to Find Images?

### **Quick Sources:**

1. **PUBG Mobile Wiki** (Best)
   - https://pubgmobile.fandom.com/wiki/Maps
   - High quality, free to use

2. **Google Images**
   - Search: "BGMI Erangel map 4K"
   - Filter: Large size (2MP+)

3. **Reddit**
   - r/BGMI or r/PUBGMobile
   - Search: "map image"

4. **Screenshot from Game**
   - Use BlueStacks emulator
   - Open map view (M key)
   - Screenshot and crop

---

## 📐 Image Requirements

| Requirement | Value |
|-------------|-------|
| **Size** | 2048x2048px (minimum 1024x1024) |
| **Format** | JPG, JPEG, or PNG |
| **Aspect** | Square (1:1) |
| **File Size** | < 5MB |

---

## 🎯 Example File Structure

```
public/
└── maps/
    ├── erangel.jpg      ✅
    ├── miramar.jpg      ✅
    ├── sanhok.jpg       ✅
    ├── vikendi.jpg      ✅
    └── livik.jpg        ✅
```

---

## 🐛 Troubleshooting

**Image not showing?**
- Check file name is lowercase
- Check file is in `public/maps/`
- Check browser console (F12) for errors

**Markers not aligned?**
- See `MAP_IMAGES_GUIDE.md` for coordinate adjustment

---

## 📚 Full Documentation

- **MAP_IMAGES_GUIDE.md** - Complete guide with sources
- **TILED_MAPS_GUIDE.md** - Technical details

---

**Need help? Check the full guides above!** 🗺️
