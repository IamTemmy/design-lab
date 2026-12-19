The live prototype uses pre-rendered frames. The ink artwork is in ink.png. To change the design, replace the artwork at 1440 by 1792 pixels. White leaves the sheet visible. The optional poster.py recreates the sample with Bebas Neue, DM Mono and Caveat.

The mapping step uses the approved Unfold version 4 blank frames and bounds.js. Put the blank site alongside this checkout at ../paper-unfold. Generate ball.bin and z.bin using its compress.cpp and creases.py in /tmp/unfoldsim, then run the following from this project root.

    g++ -Ofast source/sim.cpp -o /tmp/notemesh
    (cd /tmp/unfoldsim && /tmp/notemesh > note.bin)
    g++ -O3 -shared -fPIC source/print.cpp -o /tmp/ink.so
    python source/map.py

Update the accessible description in dist/index.html when the event changes.
