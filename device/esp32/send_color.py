#!/usr/bin/env python3
# Usage: python3 send_color.py R G B
#   e.g. python3 send_color.py 255 40 0
# Opens the port WITHOUT toggling DTR/RTS (no board reset), waits 2s, sends "R,G,B".
import sys, time
import serial

PORT = "/dev/cu.usbserial-0001"
BAUD = 115200

def main():
    r, g, b = (int(sys.argv[i]) for i in (1, 2, 3))
    line = "%d,%d,%d\n" % (r, g, b)
    with serial.Serial() as ser:
        ser.port = PORT
        ser.baudrate = BAUD
        ser.dtr = False
        ser.rts = False
        ser.open()
        time.sleep(2)
        ser.write(line.encode())
        ser.flush()
    print("sent", line.strip(), "to", PORT)

if __name__ == "__main__":
    main()
