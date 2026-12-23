#!/bin/bash

# Create output directories if they don't exist
mkdir -p static/images/optimized/{desktop,mobile}

# Function to convert and optimize images
optimize_image() {
    local input_path="$1"
    local output_path="$2"
    local quality="$3"
    local width="$4"

    # Convert to WebP with specified quality and width
    # -alpha_q 100 ensures high quality transparency
    cwebp -alpha_q 100 -q $quality -resize $width 0 "$input_path" -o "$output_path"
}

# Process project images with optimal sizes
for image in static/images/raw/*.png static/images/raw/*.jpg static/images/raw/*.JPG; do
    # Skip if no matches found
    [ -e "$image" ] || continue
    
    base_name=$(basename "$image" .png)
    base_name=$(basename "$base_name" .jpg)
    base_name=$(basename "$base_name" .JPG)
    
    # Project photos show at up to 608px on desktop and 375px on a phone, so these are
    # 2x for sharp screens. The skyline fills the whole window and needs far more.
    desktop_width=1280
    mobile_width=750
    if [ "$base_name" = "nyc" ]; then
        desktop_width=2560
        mobile_width=1280
    fi

    # Never enlarge a photo past its original width
    original_width=$(identify -format '%w' "$image")
    [ "$original_width" -lt "$desktop_width" ] && desktop_width=$original_width
    [ "$original_width" -lt "$mobile_width" ] && mobile_width=$original_width

    optimize_image "$image" "static/images/optimized/desktop/${base_name}.webp" 82 $desktop_width
    optimize_image "$image" "static/images/optimized/mobile/${base_name}-mobile.webp" 82 $mobile_width

    echo "Processed: $base_name"
done

# The logo and icons are not built here. They are vector files in brand/.

# Print optimization results
echo "Optimization complete!"
echo "Desktop images are in: static/images/optimized/desktop/"
echo "Mobile images are in: static/images/optimized/mobile/"
