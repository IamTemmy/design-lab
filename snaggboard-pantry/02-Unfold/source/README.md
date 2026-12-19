The static site serves precomputed frames. To regenerate them from this directory with Blender 4.3, NumPy, SciPy, Pillow and GCC, run in Bash on Linux in a private temporary environment.

    g++ -Ofast compress.cpp -o /tmp/compress-sheet
    /tmp/compress-sheet > ball.bin
    g++ -Ofast sim.cpp -o /tmp/papersim
    /tmp/papersim > mesh.bin
    python3 creases.py
    blender -b -P final.py -- $(seq 0 80)
    python3 finish.py $(seq 0 80)
    python3 shadows.py
    python3 rustle.py
