import type { Metadata } from "next";
import React from "react";

// Optional: if you want dynamic metadata per guest
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const displayName = NAME_MAP[id] ?? id;
    return {
        title: `Welcome, ${displayName}!`,
    };
}

type GuestPageProps = {
    params: Promise<{
        id: string;
    }>;
};

const NAME_MAP: Record<string, string> = {
    "antonio": "Antonio Iozzo",
    "nicole": "Nicole Iozzo",
    "lorna": "Lorna Fourie",
    "thato": "Thato Mamabolo",
    "donovan": "Donovan Schlooz",
    "dylan": "Dylan Lodge"
};

const ROLE_MAP: Record<string, "visitor" | "scientist" | "engineer"> = {
    "antonio": "visitor",
    "nicole": "visitor",
    "lorna": "visitor",
    "thato": "scientist",
    "donovan": "scientist",
    "dylan": "engineer"
};

export default async function GuestPage({ params }: GuestPageProps) {
    const { id } = await params;
    const name = NAME_MAP[id] ?? id;
    const role = ROLE_MAP[id] ?? "visitor";

    // Special CEO Design for Antonio - Christmas Party Edition
    if (id === "antonio") {
        return (
            <main
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    fontFamily: "'Arial Black', 'Arial Bold', sans-serif",
                    textAlign: "center",
                    padding: "2rem",
                    background: `
                        radial-gradient(ellipse at top, #0d2818 0%, #051510 40%),
                        linear-gradient(180deg, #1a0d0d 0%, #0d2818 30%, #051510 60%, #0a0d1a 100%)
                    `,
                    backgroundSize: "100% 100%, 100% 100%",
                    color: "#ffd700",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Snowflakes overlay for Christmas */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                            repeating-linear-gradient(
                                0deg,
                                transparent,
                                transparent 50px,
                                rgba(255, 255, 255, 0.03) 50px,
                                rgba(255, 255, 255, 0.03) 51px
                            ),
                            repeating-linear-gradient(
                                90deg,
                                transparent,
                                transparent 50px,
                                rgba(255, 255, 255, 0.03) 50px,
                                rgba(255, 255, 255, 0.03) 51px
                            )
                        `,
                        pointerEvents: "none",
                        opacity: 0.5,
                    }}
                />

                {/* Christmas lights effect */}
                <div
                    style={{
                        position: "absolute",
                        top: "10%",
                        left: "5%",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "#ff0000",
                        boxShadow: "0 0 15px #ff0000, 0 0 30px #ff0000",
                        opacity: 0.9,
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        top: "15%",
                        right: "10%",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "#00ff00",
                        boxShadow: "0 0 15px #00ff00, 0 0 30px #00ff00",
                        opacity: 0.9,
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        top: "20%",
                        left: "15%",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "#ffd700",
                        boxShadow: "0 0 15px #ffd700, 0 0 30px #ffd700",
                        opacity: 0.9,
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        bottom: "15%",
                        right: "8%",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "#ff0000",
                        boxShadow: "0 0 15px #ff0000, 0 0 30px #ff0000",
                        opacity: 0.9,
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        bottom: "20%",
                        left: "12%",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "#00ff00",
                        boxShadow: "0 0 15px #00ff00, 0 0 30px #00ff00",
                        opacity: 0.9,
                    }}
                />

                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        maxWidth: "900px",
                        width: "100%",
                    }}
                >
                    {/* Premium Executive Header */}
                    <div
                        style={{
                            marginBottom: "3rem",
                            padding: "3rem 2rem",
                            background: `
                                linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 0, 0, 0.9) 100%)
                            `,
                            border: "5px solid #ffd700",
                            borderRadius: "12px",
                            boxShadow: `
                                0 0 40px rgba(255, 215, 0, 0.6),
                                0 0 80px rgba(255, 0, 0, 0.3),
                                inset 0 0 30px rgba(255, 215, 0, 0.15)
                            `,
                        }}
                    >
                        <h1
                            style={{
                                fontSize: "clamp(3rem, 9vw, 5.5rem)",
                                marginBottom: "0.5rem",
                                color: "#ff0000",
                                textShadow: `
                                    4px 4px 0px #ffd700,
                                    8px 8px 15px rgba(0, 0, 0, 0.9),
                                    0 0 30px rgba(255, 215, 0, 0.7),
                                    0 0 60px rgba(255, 0, 0, 0.4)
                                `,
                                letterSpacing: "0.15em",
                                fontWeight: "900",
                                textTransform: "uppercase",
                                lineHeight: 1.1,
                            }}
                        >
                            JURASSIC PARK
                        </h1>
                        <div
                            style={{
                                width: "100%",
                                height: "5px",
                                background: "linear-gradient(90deg, transparent, #ff0000, #ffd700, #00ff00, #ffd700, #ff0000, transparent)",
                                margin: "1.5rem 0",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(1.2rem, 3.5vw, 2rem)",
                                color: "#ffd700",
                                textShadow: `
                                    3px 3px 6px rgba(0, 0, 0, 0.9),
                                    0 0 15px rgba(255, 215, 0, 0.6)
                                `,
                                letterSpacing: "0.25em",
                                fontWeight: "bold",
                                marginBottom: "0.5rem",
                            }}
                        >
                            EXECUTIVE ACCESS
                        </p>
                        <p
                            style={{
                                fontSize: "clamp(0.9rem, 2.5vw, 1.3rem)",
                                color: "#00ff00",
                                textShadow: "0 0 10px rgba(0, 255, 0, 0.5)",
                                letterSpacing: "0.2em",
                                fontWeight: "bold",
                            }}
                        >
                            🎄 CHRISTMAS PARTY 2024 🎄
                        </p>
                    </div>

                    {/* CEO Welcome Card */}
                    <div
                        style={{
                            padding: "3rem",
                            background: `
                                linear-gradient(135deg, rgba(0, 0, 0, 0.85) 0%, rgba(20, 0, 0, 0.9) 100%)
                            `,
                            border: "4px solid #ffd700",
                            borderRadius: "12px",
                            boxShadow: `
                                0 0 50px rgba(255, 215, 0, 0.5),
                                0 0 100px rgba(255, 0, 0, 0.2),
                                inset 0 0 40px rgba(255, 215, 0, 0.1)
                            `,
                            marginBottom: "2rem",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "clamp(2rem, 6vw, 3.5rem)",
                                marginBottom: "1rem",
                                color: "#ffd700",
                                textShadow: `
                                    3px 3px 8px rgba(0, 0, 0, 0.9),
                                    0 0 20px rgba(255, 215, 0, 0.7)
                                `,
                                letterSpacing: "0.15em",
                                fontWeight: "bold",
                            }}
                        >
                            Welcome, {name}!
                        </h2>
                        <p
                            style={{
                                fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
                                color: "#ffd700",
                                textShadow: "0 0 10px rgba(255, 215, 0, 0.5)",
                                letterSpacing: "0.1em",
                                marginBottom: "1.5rem",
                                fontWeight: "bold",
                            }}
                        >
                            CEO • ALPHA
                        </p>
                        <div
                            style={{
                                width: "70%",
                                height: "3px",
                                background: "linear-gradient(90deg, transparent, #ffd700, #ff0000, #ffd700, transparent)",
                                margin: "0 auto 2rem",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(1.1rem, 2.8vw, 1.5rem)",
                                color: "#e0e0e0",
                                textShadow: "2px 2px 5px rgba(0, 0, 0, 0.9)",
                                lineHeight: 1.8,
                                maxWidth: "700px",
                                margin: "0 auto 1.5rem",
                            }}
                        >
                            Thank you for leading Alpha to another incredible year!
                            <br />
                            <span style={{ color: "#00ff00", fontWeight: "bold", fontSize: "1.2em" }}>
                                🎅 Merry Christmas! 🎄
                            </span>
                        </p>
                        <p
                            style={{
                                fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
                                color: "#ffd700",
                                textShadow: "0 0 10px rgba(255, 215, 0, 0.6)",
                                lineHeight: 1.6,
                                maxWidth: "650px",
                                margin: "0 auto",
                                fontStyle: "italic",
                            }}
                        >
                            "Life finds a way... and so does our team!"
                        </p>
                    </div>

                    {/* Executive Badge */}
                    <div
                        style={{
                            display: "inline-block",
                            padding: "1.5rem 3rem",
                            background: `
                                linear-gradient(135deg, rgba(255, 0, 0, 0.3) 0%, rgba(255, 215, 0, 0.2) 100%)
                            `,
                            border: "3px solid #ffd700",
                            borderRadius: "8px",
                            marginTop: "1rem",
                            boxShadow: `
                                0 0 30px rgba(255, 215, 0, 0.4),
                                0 0 60px rgba(255, 0, 0, 0.2)
                            `,
                        }}
                    >
                        <p
                            style={{
                                fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                                color: "#ffd700",
                                textShadow: `
                                    2px 2px 4px rgba(0, 0, 0, 0.9),
                                    0 0 15px rgba(255, 215, 0, 0.6)
                                `,
                                letterSpacing: "0.15em",
                                margin: 0,
                                fontWeight: "bold",
                            }}
                        >
                            👑 VIP EXECUTIVE ACCESS • ALL AREAS UNLOCKED 👑
                        </p>
                    </div>

                    {/* Christmas Party Notice */}
                    <div
                        style={{
                            marginTop: "2rem",
                            padding: "1.5rem",
                            background: "rgba(0, 255, 0, 0.15)",
                            border: "2px solid #00ff00",
                            borderRadius: "8px",
                        }}
                    >
                        <p
                            style={{
                                fontSize: "clamp(0.95rem, 2.2vw, 1.2rem)",
                                color: "#00ff00",
                                textShadow: "0 0 10px rgba(0, 255, 0, 0.6)",
                                letterSpacing: "0.1em",
                                margin: 0,
                                fontWeight: "bold",
                            }}
                        >
                            🎉 Enjoy the Alpha Christmas Party! 🎉
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    // Visitor design (current design)
    if (role === "visitor") {
        return (
            <main
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    fontFamily: "'Arial Black', 'Arial Bold', sans-serif",
                    textAlign: "center",
                    padding: "2rem",
                    background: `
                        radial-gradient(ellipse at top, #1a4d2e 0%, #0d2818 40%),
                        linear-gradient(180deg, #2d5016 0%, #1a3d0e 50%, #0f1f0a 100%)
                    `,
                    backgroundSize: "100% 100%, 100% 100%",
                    color: "#ffd700",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Animated background overlay for depth */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                            repeating-linear-gradient(
                                90deg,
                                transparent,
                                transparent 2px,
                                rgba(0, 0, 0, 0.1) 2px,
                                rgba(0, 0, 0, 0.1) 4px
                            )
                        `,
                        pointerEvents: "none",
                        opacity: 0.3,
                    }}
                />

                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        maxWidth: "800px",
                        width: "100%",
                    }}
                >
                    {/* Main Logo/Title */}
                    <div
                        style={{
                            marginBottom: "3rem",
                            padding: "2rem",
                            background: "rgba(0, 0, 0, 0.6)",
                            border: "4px solid #ffd700",
                            borderRadius: "8px",
                            boxShadow: `
                                0 0 20px rgba(255, 215, 0, 0.3),
                                inset 0 0 20px rgba(255, 215, 0, 0.1)
                            `,
                        }}
                    >
                        <h1
                            style={{
                                fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
                                marginBottom: "0.5rem",
                                color: "#ff0000",
                                textShadow: `
                                    3px 3px 0px #ffd700,
                                    6px 6px 10px rgba(0, 0, 0, 0.8),
                                    0 0 20px rgba(255, 215, 0, 0.5)
                                `,
                                letterSpacing: "0.1em",
                                fontWeight: "900",
                                textTransform: "uppercase",
                                lineHeight: 1.1,
                            }}
                        >
                            JURASSIC PARK
                        </h1>
                        <div
                            style={{
                                width: "100%",
                                height: "4px",
                                background: "linear-gradient(90deg, transparent, #ffd700, transparent)",
                                margin: "1rem 0",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(1rem, 3vw, 1.5rem)",
                                color: "#ffd700",
                                textShadow: "2px 2px 4px rgba(0, 0, 0, 0.8)",
                                letterSpacing: "0.2em",
                                fontWeight: "bold",
                            }}
                        >
                            ACCESS GRANTED
                        </p>
                    </div>

                    {/* Welcome Card */}
                    <div
                        style={{
                            padding: "2.5rem",
                            background: "rgba(0, 0, 0, 0.7)",
                            border: "3px solid #ffd700",
                            borderRadius: "8px",
                            boxShadow: `
                                0 0 30px rgba(255, 215, 0, 0.4),
                                inset 0 0 30px rgba(255, 215, 0, 0.05)
                            `,
                            marginBottom: "2rem",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
                                marginBottom: "1.5rem",
                                color: "#ffd700",
                                textShadow: "3px 3px 6px rgba(0, 0, 0, 0.9)",
                                letterSpacing: "0.1em",
                                fontWeight: "bold",
                            }}
                        >
                            Welcome, {name}!
                        </h2>
                        <div
                            style={{
                                width: "60%",
                                height: "2px",
                                background: "linear-gradient(90deg, transparent, #ffd700, transparent)",
                                margin: "0 auto 1.5rem",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                                color: "#e0e0e0",
                                textShadow: "1px 1px 3px rgba(0, 0, 0, 0.8)",
                                lineHeight: 1.6,
                                maxWidth: "600px",
                                margin: "0 auto",
                            }}
                        >
                            Please proceed to the Visitor Center.
                            <br />
                            <span style={{ color: "#ff6b6b", fontWeight: "bold" }}>
                                Beware of unexpected raptor activity.
                            </span>
                        </p>
                    </div>

                    {/* Warning Badge */}
                    <div
                        style={{
                            display: "inline-block",
                            padding: "1rem 2rem",
                            background: "rgba(255, 0, 0, 0.2)",
                            border: "2px solid #ff0000",
                            borderRadius: "4px",
                            marginTop: "1rem",
                        }}
                    >
                        <p
                            style={{
                                fontSize: "0.9rem",
                                color: "#ffd700",
                                textShadow: "1px 1px 2px rgba(0, 0, 0, 0.8)",
                                letterSpacing: "0.1em",
                                margin: 0,
                            }}
                        >
                            ⚠️ STAY ON DESIGNATED PATHS
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    // Expedition Scientist design
    if (role === "scientist") {
        return (
            <main
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    fontFamily: "'Courier New', monospace",
                    textAlign: "center",
                    padding: "2rem",
                    background: `
                        radial-gradient(ellipse at center, #0a2e1a 0%, #051510 50%),
                        linear-gradient(135deg, #1a3d2e 0%, #0d2818 50%, #051510 100%)
                    `,
                    backgroundSize: "100% 100%, 100% 100%",
                    color: "#00ff88",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Technical grid overlay */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                            repeating-linear-gradient(
                                0deg,
                                transparent,
                                transparent 20px,
                                rgba(0, 255, 136, 0.1) 20px,
                                rgba(0, 255, 136, 0.1) 21px
                            ),
                            repeating-linear-gradient(
                                90deg,
                                transparent,
                                transparent 20px,
                                rgba(0, 255, 136, 0.1) 20px,
                                rgba(0, 255, 136, 0.1) 21px
                            )
                        `,
                        pointerEvents: "none",
                    }}
                />

                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        maxWidth: "900px",
                        width: "100%",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            marginBottom: "3rem",
                            padding: "2rem",
                            background: "rgba(0, 0, 0, 0.8)",
                            border: "3px solid #00ff88",
                            borderRadius: "4px",
                            boxShadow: `
                                0 0 30px rgba(0, 255, 136, 0.4),
                                inset 0 0 20px rgba(0, 255, 136, 0.1)
                            `,
                        }}
                    >
                        <h1
                            style={{
                                fontSize: "clamp(2rem, 7vw, 3.5rem)",
                                marginBottom: "0.5rem",
                                color: "#00ff88",
                                textShadow: `
                                    0 0 10px rgba(0, 255, 136, 0.8),
                                    0 0 20px rgba(0, 255, 136, 0.4)
                                `,
                                letterSpacing: "0.2em",
                                fontWeight: "bold",
                                textTransform: "uppercase",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            EXPEDITION TEAM
                        </h1>
                        <div
                            style={{
                                width: "100%",
                                height: "2px",
                                background: "linear-gradient(90deg, transparent, #00ff88, transparent)",
                                margin: "1rem 0",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(0.9rem, 2.5vw, 1.2rem)",
                                color: "#00ff88",
                                textShadow: "0 0 5px rgba(0, 255, 136, 0.6)",
                                letterSpacing: "0.15em",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            FIELD RESEARCH DIVISION
                        </p>
                    </div>

                    {/* Scientist Card */}
                    <div
                        style={{
                            padding: "2.5rem",
                            background: "rgba(0, 0, 0, 0.85)",
                            border: "2px solid #00ff88",
                            borderRadius: "4px",
                            boxShadow: `
                                0 0 25px rgba(0, 255, 136, 0.3),
                                inset 0 0 25px rgba(0, 255, 136, 0.05)
                            `,
                            marginBottom: "2rem",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "clamp(1.3rem, 4vw, 2rem)",
                                marginBottom: "1.5rem",
                                color: "#00ff88",
                                textShadow: "0 0 10px rgba(0, 255, 136, 0.6)",
                                letterSpacing: "0.1em",
                                fontWeight: "bold",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            Dr. {name}
                        </h2>
                        <div
                            style={{
                                width: "50%",
                                height: "1px",
                                background: "linear-gradient(90deg, transparent, #00ff88, transparent)",
                                margin: "0 auto 1.5rem",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(0.95rem, 2.2vw, 1.15rem)",
                                color: "#b0ffd0",
                                textShadow: "0 0 5px rgba(0, 255, 136, 0.4)",
                                lineHeight: 1.8,
                                maxWidth: "650px",
                                margin: "0 auto 1.5rem",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            &gt; EXPEDITION SCIENTIST CLEARANCE ACTIVE
                            <br />
                            &gt; FIELD RESEARCH PROTOCOLS ENABLED
                            <br />
                            &gt; SPECIMEN COLLECTION AUTHORIZED
                        </p>
                        <div
                            style={{
                                padding: "1rem",
                                background: "rgba(0, 255, 136, 0.1)",
                                border: "1px solid #00ff88",
                                borderRadius: "2px",
                                marginTop: "1.5rem",
                            }}
                        >
                            <p
                                style={{
                                    fontSize: "0.85rem",
                                    color: "#00ff88",
                                    textShadow: "0 0 5px rgba(0, 255, 136, 0.6)",
                                    letterSpacing: "0.1em",
                                    margin: 0,
                                    fontFamily: "'Courier New', monospace",
                                }}
                            >
                                [STATUS] Proceed to Research Station Alpha
                            </p>
                        </div>
                    </div>

                    {/* Data Badge */}
                    <div
                        style={{
                            display: "inline-block",
                            padding: "1rem 2rem",
                            background: "rgba(0, 255, 136, 0.15)",
                            border: "2px solid #00ff88",
                            borderRadius: "2px",
                            marginTop: "1rem",
                        }}
                    >
                        <p
                            style={{
                                fontSize: "0.85rem",
                                color: "#00ff88",
                                textShadow: "0 0 5px rgba(0, 255, 136, 0.6)",
                                letterSpacing: "0.1em",
                                margin: 0,
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            ⚗️ RESEARCH DATA COLLECTION ACTIVE
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    // Park Systems Engineer design
    if (role === "engineer") {
        return (
            <main
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    fontFamily: "'Courier New', monospace",
                    textAlign: "center",
                    padding: "2rem",
                    background: `
                        radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a1a 50%),
                        linear-gradient(135deg, #16213e 0%, #0f1419 50%, #050608 100%)
                    `,
                    backgroundSize: "100% 100%, 100% 100%",
                    color: "#00d4ff",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Circuit board pattern */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: `
                            repeating-linear-gradient(
                                0deg,
                                transparent,
                                transparent 15px,
                                rgba(0, 212, 255, 0.08) 15px,
                                rgba(0, 212, 255, 0.08) 16px
                            ),
                            repeating-linear-gradient(
                                90deg,
                                transparent,
                                transparent 15px,
                                rgba(0, 212, 255, 0.08) 15px,
                                rgba(0, 212, 255, 0.08) 16px
                            )
                        `,
                        pointerEvents: "none",
                    }}
                />

                <div
                    style={{
                        position: "relative",
                        zIndex: 1,
                        maxWidth: "900px",
                        width: "100%",
                    }}
                >
                    {/* Control Room Header */}
                    <div
                        style={{
                            marginBottom: "3rem",
                            padding: "2rem",
                            background: "rgba(0, 0, 0, 0.9)",
                            border: "3px solid #00d4ff",
                            borderRadius: "4px",
                            boxShadow: `
                                0 0 40px rgba(0, 212, 255, 0.5),
                                inset 0 0 30px rgba(0, 212, 255, 0.1)
                            `,
                        }}
                    >
                        <h1
                            style={{
                                fontSize: "clamp(2rem, 7vw, 3.5rem)",
                                marginBottom: "0.5rem",
                                color: "#00d4ff",
                                textShadow: `
                                    0 0 15px rgba(0, 212, 255, 0.9),
                                    0 0 30px rgba(0, 212, 255, 0.5)
                                `,
                                letterSpacing: "0.2em",
                                fontWeight: "bold",
                                textTransform: "uppercase",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            CONTROL SYSTEMS
                        </h1>
                        <div
                            style={{
                                width: "100%",
                                height: "2px",
                                background: "linear-gradient(90deg, transparent, #00d4ff, transparent)",
                                margin: "1rem 0",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(0.9rem, 2.5vw, 1.2rem)",
                                color: "#00d4ff",
                                textShadow: "0 0 8px rgba(0, 212, 255, 0.7)",
                                letterSpacing: "0.15em",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            PARK INFRASTRUCTURE MANAGEMENT
                        </p>
                    </div>

                    {/* Engineer Card */}
                    <div
                        style={{
                            padding: "2.5rem",
                            background: "rgba(0, 0, 0, 0.9)",
                            border: "2px solid #00d4ff",
                            borderRadius: "4px",
                            boxShadow: `
                                0 0 30px rgba(0, 212, 255, 0.4),
                                inset 0 0 30px rgba(0, 212, 255, 0.05)
                            `,
                            marginBottom: "2rem",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "clamp(1.3rem, 4vw, 2rem)",
                                marginBottom: "1.5rem",
                                color: "#00d4ff",
                                textShadow: "0 0 12px rgba(0, 212, 255, 0.7)",
                                letterSpacing: "0.1em",
                                fontWeight: "bold",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            {name}
                        </h2>
                        <div
                            style={{
                                width: "50%",
                                height: "1px",
                                background: "linear-gradient(90deg, transparent, #00d4ff, transparent)",
                                margin: "0 auto 1.5rem",
                            }}
                        />
                        <p
                            style={{
                                fontSize: "clamp(0.95rem, 2.2vw, 1.15rem)",
                                color: "#b0e0ff",
                                textShadow: "0 0 6px rgba(0, 212, 255, 0.5)",
                                lineHeight: 1.8,
                                maxWidth: "650px",
                                margin: "0 auto 1.5rem",
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            &gt; SYSTEMS ENGINEER CLEARANCE ACTIVE
                            <br />
                            &gt; INFRASTRUCTURE ACCESS GRANTED
                            <br />
                            &gt; CONTROL ROOM AUTHORIZATION VERIFIED
                        </p>
                        <div
                            style={{
                                padding: "1rem",
                                background: "rgba(0, 212, 255, 0.1)",
                                border: "1px solid #00d4ff",
                                borderRadius: "2px",
                                marginTop: "1.5rem",
                            }}
                        >
                            <p
                                style={{
                                    fontSize: "0.85rem",
                                    color: "#00d4ff",
                                    textShadow: "0 0 8px rgba(0, 212, 255, 0.7)",
                                    letterSpacing: "0.1em",
                                    margin: 0,
                                    fontFamily: "'Courier New', monospace",
                                }}
                            >
                                [STATUS] Proceed to Control Room
                            </p>
                        </div>
                    </div>

                    {/* System Status Badge */}
                    <div
                        style={{
                            display: "inline-block",
                            padding: "1rem 2rem",
                            background: "rgba(0, 212, 255, 0.15)",
                            border: "2px solid #00d4ff",
                            borderRadius: "2px",
                            marginTop: "1rem",
                        }}
                    >
                        <p
                            style={{
                                fontSize: "0.85rem",
                                color: "#00d4ff",
                                textShadow: "0 0 8px rgba(0, 212, 255, 0.7)",
                                letterSpacing: "0.1em",
                                margin: 0,
                                fontFamily: "'Courier New', monospace",
                            }}
                        >
                            ⚙️ ALL SYSTEMS OPERATIONAL
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    // Fallback (shouldn't happen)
    return null;
}
