# Embedded systems

Small systems. Exacting engineering.

## intro

Embedded systems perform dedicated functions inside larger products. Their constraints make engineering tangible: memory is limited, timing matters, power is finite and software interacts directly with electronics. The result may be a tiny sensor node, an industrial controller or a Linux-powered gateway.

## meaning

A microcontroller typically integrates a processor core, memory and peripherals on one chip. A microprocessor-based system often uses external memory and can support richer operating systems. The boundary is not absolute. Firmware is software closely tied to hardware, and its behaviour depends on electrical connections, timing and device-specific registers.

## architecture

A boot process initialises hardware and starts application code. Drivers expose peripherals through controlled interfaces. Interrupt handlers respond to events, while tasks or a main loop perform work. Timers establish periodic behaviour. A real-time operating system can schedule tasks under explicit timing requirements, but using an RTOS does not automatically make deadlines correct.

## concepts

GPIO reads and drives digital pins. UART provides asynchronous serial communication. SPI uses clocked transfers and device selection. I2C addresses devices on a shared two-wire bus. Interrupts require short, carefully designed handlers. Volatile memory qualifiers do not replace concurrency control. Stack limits, heap fragmentation and buffer boundaries matter on constrained devices.

## applications

Embedded code controls appliances, instruments, wearables and robotic subsystems. A simple button interface must handle bouncing and timing. A logger must survive interrupted power without corrupting records. A motor controller must enter a safe state on sensor failure. These details are central functionality rather than polish added after the main program works.

## tools

C and C++ are common firmware languages, while Rust supports some embedded targets. Vendor SDKs configure peripherals. PlatformIO and native build systems organise dependencies. Debug probes enable breakpoints and memory inspection. Logic analysers reveal digital signals. Embedded Linux adds drivers, userspace and package management but requires more resources and operational maintenance.

## beginner

Blink an LED without blocking the entire program, then add a debounced button. Read a sensor and display values over serial output. Draw the wiring, record voltage levels and inspect what happens when the peripheral is absent. Learn how to reset and recover the board before changing boot settings.

## intermediate

Implement a ring buffer for incoming UART data and parse bounded messages. Separate hardware access from application logic so parts can be tested on a desktop. Add watchdog handling and persistent configuration with versioning. Measure interrupt latency and stack usage under realistic activity.

## advanced

Investigate bootloaders, signed updates, direct memory access and real-time scheduling. Analyse priority inversion and shared-resource protection. Build a fault injection plan covering brownouts, malformed inputs and peripheral timeouts. For embedded Linux, understand device trees, driver boundaries and the responsibility of long-term security updates.

## project

Create a low-voltage data logger with a documented binary record format, checksums and recovery after interrupted writes. Add a command-line decoder and tests for truncated files. Publish a schematic and reproducible build instructions so someone can diagnose both hardware and software problems.

## limits

Firmware bugs can have physical consequences. Pin voltage mismatches can damage components. Timing assumptions can break under additional interrupts. Use current-limited supplies, appropriate isolation and documented safe states. Do not experiment with high voltage, dangerous actuators or life-critical systems without qualified oversight.

## References

- [Arduino documentation](https://docs.arduino.cc/)
- [FreeRTOS documentation](https://www.freertos.org/Documentation/00-Overview)