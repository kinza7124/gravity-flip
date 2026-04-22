import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableWithoutFeedback,
  Animated,
  Text,
  Easing,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaFrame } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Shield, FileText } from "lucide-react-native";

const { width, height } = Dimensions.get("window");
const PLAYER_SIZE = 36;
const OBSTACLE_WIDTH = 40;
const GROUND_HEIGHT = 60;

interface Obstacle {
  id: number;
  x: number;
  type: "spike" | "block" | "top-spike";
  passed: boolean;
}

type GameState = "menu" | "playing" | "gameOver";

export default function GameScreen() {
  const router = useRouter();
  const frame = useSafeAreaFrame();
  const gameHeight = frame.height || height;
  const groundY = gameHeight - GROUND_HEIGHT - PLAYER_SIZE;
  const ceilingY = GROUND_HEIGHT;

  const [gameState, setGameState] = useState<GameState>("menu");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);

  const gravityRef = useRef<"down" | "up">("down");
  const playerY = useRef(new Animated.Value(groundY)).current;
  const playerYValueRef = useRef(groundY);
  const playerRotation = useRef(new Animated.Value(0)).current;
  const playerGlow = useRef(new Animated.Value(0.5)).current;
  const gameSpeed = useRef(4);
  const animationRef = useRef<number | null>(null);
  const lastObstacleTime = useRef(0);
  const scoreRef = useRef(0);
  const obstacleIdCounter = useRef(0);
  const isFlippingRef = useRef(false);

  const bgAnimatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const listener = playerY.addListener(({ value }) => {
      playerYValueRef.current = value;
    });
    return () => {
      playerY.removeListener(listener);
    };
  }, [playerY]);

  useEffect(() => {
    void loadBestScore();
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.timing(bgAnimatedValue, {
        toValue: 1,
        duration: 8000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [bgAnimatedValue]);

  const loadBestScore = async () => {
    try {
      const stored = await AsyncStorage.getItem("@best_score");
      if (stored) setBestScore(parseInt(stored, 10));
    } catch (e) {
      console.log("Error loading best score:", e);
    }
  };

  const saveBestScore = async (newScore: number) => {
    try {
      await AsyncStorage.setItem("@best_score", newScore.toString());
    } catch (e) {
      console.log("Error saving best score:", e);
    }
  };

  const flipGravity = useCallback(() => {
    if (gameState !== "playing" || isFlippingRef.current) return;

    isFlippingRef.current = true;
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const currentGravity = gravityRef.current;
    const targetY = currentGravity === "down" ? ceilingY : groundY;

    gravityRef.current = currentGravity === "down" ? "up" : "down";

    Animated.parallel([
      Animated.timing(playerY, {
        toValue: targetY,
        duration: 160,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(playerRotation, {
        toValue: currentGravity === "down" ? 180 : 0,
        duration: 160,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(playerGlow, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.timing(playerGlow, {
          toValue: 0.5,
          duration: 150,
          useNativeDriver: false,
        }),
      ]),
    ]).start(() => {
      isFlippingRef.current = false;
    });
  }, [gameState, groundY, ceilingY, playerY, playerRotation, playerGlow]);

  const spawnObstacle = useCallback(() => {
    const types: Obstacle["type"][] = ["spike", "block", "top-spike"];
    const type = types[Math.floor(Math.random() * types.length)];

    const newObstacle: Obstacle = {
      id: obstacleIdCounter.current++,
      x: width + 50,
      type,
      passed: false,
    };

    setObstacles((prev) => [...prev.slice(-8), newObstacle]);
  }, []);

  const checkCollision = useCallback(
    (obstacle: Obstacle, currentPlayerY: number): boolean => {
      const playerX = width * 0.2;
      const playerRadius = PLAYER_SIZE / 2 - 4;

      if (
        obstacle.x < playerX + playerRadius &&
        obstacle.x + OBSTACLE_WIDTH > playerX - playerRadius
      ) {
        if (obstacle.type === "spike") {
          const spikeTop = groundY - playerRadius;
          if (currentPlayerY > spikeTop - 20) return true;
        } else if (obstacle.type === "top-spike") {
          const spikeBottom = ceilingY + playerRadius;
          if (currentPlayerY < spikeBottom + 20) return true;
        } else if (obstacle.type === "block") {
          const blockCenter = gameHeight / 2;
          const blockHeight = 80;
          const blockTop = blockCenter - blockHeight / 2;
          const blockBottom = blockCenter + blockHeight / 2;
          if (
            currentPlayerY + playerRadius > blockTop &&
            currentPlayerY - playerRadius < blockBottom
          ) {
            return true;
          }
        }
      }
      return false;
    },
    [groundY, ceilingY, gameHeight]
  );

  const endGame = useCallback(() => {
    setGameState("gameOver");
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

    if (scoreRef.current > bestScore) {
      setBestScore(scoreRef.current);
      void saveBestScore(scoreRef.current);
    }
  }, [bestScore]);

  const gameLoop = useCallback(() => {
    const now = Date.now();

    gameSpeed.current += 0.002;

    if (now - lastObstacleTime.current > 1800 / (1 + gameSpeed.current / 15)) {
      spawnObstacle();
      lastObstacleTime.current = now;
    }

    setObstacles((prevObstacles) => {
      const updatedObstacles: Obstacle[] = [];
      const currentPlayerY = playerYValueRef.current;

      for (const obstacle of prevObstacles) {
        const newX = obstacle.x - gameSpeed.current;

        if (!obstacle.passed && newX + OBSTACLE_WIDTH < width * 0.2 - PLAYER_SIZE / 2) {
          scoreRef.current += 1;
          setScore(scoreRef.current);
          obstacle.passed = true;
        }

        if (checkCollision({ ...obstacle, x: newX }, currentPlayerY)) {
          endGame();
          return prevObstacles;
        }

        if (newX > -OBSTACLE_WIDTH) {
          updatedObstacles.push({ ...obstacle, x: newX });
        }
      }

      return updatedObstacles;
    });
  }, [spawnObstacle, checkCollision, endGame]);

  const startGame = useCallback(() => {
    setGameState("playing");
    setScore(0);
    scoreRef.current = 0;
    setObstacles([]);
    gameSpeed.current = 4;
    lastObstacleTime.current = Date.now();
    gravityRef.current = "down";
    playerY.setValue(groundY);
    playerYValueRef.current = groundY;
    playerRotation.setValue(0);
    playerGlow.setValue(0.5);

    const loop = () => {
      gameLoop();
      animationRef.current = requestAnimationFrame(loop);
    };
    animationRef.current = requestAnimationFrame(loop);
  }, [gameLoop, groundY, playerY, playerRotation, playerGlow]);

  const goToMenu = useCallback(() => {
    setGameState("menu");
    setObstacles([]);
    setScore(0);
    scoreRef.current = 0;
    gravityRef.current = "down";
    playerY.setValue(groundY);
    playerYValueRef.current = groundY;
    playerRotation.setValue(0);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  }, [groundY, playerY, playerRotation]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const renderObstacle = (obstacle: Obstacle) => {
    if (obstacle.type === "spike") {
      return (
        <View
          key={obstacle.id}
          style={[
            styles.obstacle,
            {
              left: obstacle.x,
              bottom: GROUND_HEIGHT,
              width: OBSTACLE_WIDTH,
              height: 50,
              backgroundColor: "transparent",
            },
          ]}
        >
          <View style={styles.spike} />
        </View>
      );
    } else if (obstacle.type === "top-spike") {
      return (
        <View
          key={obstacle.id}
          style={[
            styles.obstacle,
            {
              left: obstacle.x,
              top: GROUND_HEIGHT,
              width: OBSTACLE_WIDTH,
              height: 50,
              backgroundColor: "transparent",
            },
          ]}
        >
          <View style={styles.spikeDown} />
        </View>
      );
    } else {
      return (
        <View
          key={obstacle.id}
          style={[
            styles.obstacle,
            {
              left: obstacle.x,
              top: (gameHeight - 80) / 2,
              width: OBSTACLE_WIDTH,
              height: 80,
            },
          ]}
        >
          <View style={styles.block} />
          <View style={styles.blockGlow} />
          <View style={styles.blockCore} />
          <View style={styles.blockLight} />
          <View style={styles.blockAccent} />
        </View>
      );
    }
  };

  const bgTranslateX = bgAnimatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -100],
  });

  return (
    <TouchableWithoutFeedback onPress={flipGravity} disabled={gameState !== "playing"}>
      <View style={styles.container}>
        <StatusBar style="light" />

        <LinearGradient
          colors={["#0a0a0f", "#12121a", "#0d0d14"]}
          style={styles.background}
        >
          <Animated.View
            style={[
              styles.grid,
              { transform: [{ translateX: bgTranslateX }] },
            ]}
          >
            {[...Array(12)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.gridLine,
                  { left: i * 100 },
                ]}
              />
            ))}
          </Animated.View>

          <View style={[styles.ground, { height: GROUND_HEIGHT }]} />
          <View style={[styles.ceiling, { height: GROUND_HEIGHT }]} />

          {obstacles.map(renderObstacle)}

          <Animated.View
            style={[
              styles.player,
              {
                transform: [
                  { translateY: playerY },
                  { translateX: width * 0.2 - PLAYER_SIZE / 2 },
                  { rotate: playerRotation.interpolate({
                    inputRange: [0, 180],
                    outputRange: ["0deg", "180deg"],
                  }) },
                ],
              },
            ]}
          >
            <Animated.View
              style={[
                styles.playerGlow,
                {
                  opacity: playerGlow.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.3, 0.8],
                  }),
                },
              ]}
            />
            <View style={styles.playerInner} />
            <View style={styles.playerCore} />
          </Animated.View>

          {gameState === "playing" && (
            <View style={styles.scoreContainer}>
              <Text style={styles.scoreText}>{score}</Text>
              <Text style={styles.scoreLabel}>SCORE</Text>
            </View>
          )}

          {gameState === "menu" && (
            <View style={styles.overlay}>
              <View style={styles.titleContainer}>
                <Text style={styles.title}>GRAVITY</Text>
                <Text style={styles.titleAccent}>SWITCH</Text>
              </View>
              <View style={styles.bestScoreContainer}>
                <Text style={styles.bestScoreLabel}>BEST</Text>
                <Text style={styles.bestScoreValue}>{bestScore}</Text>
              </View>
              <TouchableWithoutFeedback onPress={startGame}>
                <View style={styles.playButton}>
                  <LinearGradient
                    colors={["#00d4ff", "#00a8cc"]}
                    style={styles.playButtonGradient}
                  >
                    <Text style={styles.playButtonText}>TAP TO PLAY</Text>
                  </LinearGradient>
                </View>
              </TouchableWithoutFeedback>
              <Text style={styles.tip}>Tap anywhere to flip gravity</Text>
              <View style={styles.legalLinks}>
                <TouchableOpacity onPress={() => router.push("/privacy-policy")} style={styles.legalLink}>
                  <Shield color="rgba(255, 255, 255, 0.5)" size={14} />
                  <Text style={styles.legalLinkText}>Privacy</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push("/terms-of-service")} style={styles.legalLink}>
                  <FileText color="rgba(255, 255, 255, 0.5)" size={14} />
                  <Text style={styles.legalLinkText}>Terms</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {gameState === "gameOver" && (
            <View style={styles.overlay}>
              <Text style={styles.gameOverTitle}>GAME OVER</Text>
              <View style={styles.scoreBox}>
                <Text style={styles.finalScoreLabel}>SCORE</Text>
                <Text style={styles.finalScoreValue}>{score}</Text>
                {score >= bestScore && score > 0 && (
                  <Text style={styles.newBestText}>NEW BEST!</Text>
                )}
              </View>
              <View style={styles.bestScoreBox}>
                <Text style={styles.bestLabel}>BEST</Text>
                <Text style={styles.bestValue}>{bestScore}</Text>
              </View>
              <TouchableWithoutFeedback onPress={startGame}>
                <View style={styles.retryButton}>
                  <LinearGradient
                    colors={["#ff00ff", "#cc00cc"]}
                    style={styles.retryButtonGradient}
                  >
                    <Text style={styles.retryButtonText}>RETRY</Text>
                  </LinearGradient>
                </View>
              </TouchableWithoutFeedback>
              <TouchableWithoutFeedback onPress={goToMenu}>
                <Text style={styles.menuText}>MAIN MENU</Text>
              </TouchableWithoutFeedback>
            </View>
          )}
        </LinearGradient>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  grid: {
    position: "absolute",
    width: width + 100,
    height: "100%",
    flexDirection: "row",
  },
  gridLine: {
    position: "absolute",
    width: 2,
    height: "100%",
    backgroundColor: "rgba(0, 212, 255, 0.08)",
  },
  ground: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1a1a2e",
    borderTopWidth: 2,
    borderTopColor: "#00d4ff",
  },
  ceiling: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1a1a2e",
    borderBottomWidth: 2,
    borderBottomColor: "#00d4ff",
  },
  player: {
    position: "absolute",
    top: 0,
    left: 0,
    width: PLAYER_SIZE,
    height: PLAYER_SIZE,
    justifyContent: "center",
    alignItems: "center",
  },
  playerGlow: {
    position: "absolute",
    width: PLAYER_SIZE + 20,
    height: PLAYER_SIZE + 20,
    borderRadius: (PLAYER_SIZE + 20) / 2,
    backgroundColor: "#00d4ff",
  },
  playerInner: {
    width: PLAYER_SIZE,
    height: PLAYER_SIZE,
    borderRadius: 8,
    backgroundColor: "#00d4ff",
    shadowColor: "#00d4ff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  playerCore: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 4,
    backgroundColor: "#ffffff",
  },
  obstacle: {
    position: "absolute",
  },
  spike: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: OBSTACLE_WIDTH / 2,
    borderRightWidth: OBSTACLE_WIDTH / 2,
    borderBottomWidth: 50,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#ff00ff",
  },
  spikeDown: {
    width: 0,
    height: 0,
    backgroundColor: "transparent",
    borderStyle: "solid",
    borderLeftWidth: OBSTACLE_WIDTH / 2,
    borderRightWidth: OBSTACLE_WIDTH / 2,
    borderTopWidth: 50,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#ff00ff",
  },
  block: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#1a1a2e",
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#ff00ff",
  },
  blockGlow: {
    position: "absolute",
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 6,
    backgroundColor: "rgba(255, 0, 255, 0.2)",
  },
  blockCore: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#ff00ff",
    top: "50%",
    left: "50%",
    marginTop: -6,
    marginLeft: -6,
  },
  blockLight: {
    position: "absolute",
    width: 6,
    height: "80%",
    backgroundColor: "rgba(255, 0, 255, 0.3)",
    left: 6,
    top: "10%",
  },
  blockAccent: {
    position: "absolute",
    width: 2,
    height: 2,
    backgroundColor: "#ffffff",
    top: 4,
    right: 4,
    borderRadius: 1,
  },
  scoreContainer: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  scoreText: {
    fontSize: 64,
    fontWeight: "900",
    color: "#00d4ff",
    textShadowColor: "rgba(0, 212, 255, 0.5)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  scoreLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "rgba(0, 212, 255, 0.7)",
    letterSpacing: 4,
    marginTop: 4,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(10, 10, 15, 0.92)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: 6,
    textShadowColor: "rgba(0, 212, 255, 0.8)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  titleAccent: {
    fontSize: 42,
    fontWeight: "900",
    color: "#00d4ff",
    letterSpacing: 6,
    textShadowColor: "rgba(0, 212, 255, 0.8)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    marginTop: -8,
  },
  bestScoreContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  bestScoreLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.5)",
    letterSpacing: 4,
  },
  bestScoreValue: {
    fontSize: 36,
    fontWeight: "800",
    color: "#ff00ff",
    marginTop: 4,
    textShadowColor: "rgba(255, 0, 255, 0.4)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  playButton: {
    borderRadius: 30,
    overflow: "hidden",
  },
  playButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 48,
  },
  playButtonText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0a0a0f",
    letterSpacing: 3,
  },
  tip: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.4)",
    marginTop: 30,
    letterSpacing: 1,
  },
  gameOverTitle: {
    fontSize: 38,
    fontWeight: "900",
    color: "#ff0055",
    letterSpacing: 6,
    marginBottom: 30,
    textShadowColor: "rgba(255, 0, 85, 0.5)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  scoreBox: {
    alignItems: "center",
    marginBottom: 20,
  },
  finalScoreLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.5)",
    letterSpacing: 4,
  },
  finalScoreValue: {
    fontSize: 56,
    fontWeight: "900",
    color: "#00d4ff",
    textShadowColor: "rgba(0, 212, 255, 0.5)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  newBestText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#ff00ff",
    marginTop: 8,
    letterSpacing: 3,
  },
  bestScoreBox: {
    alignItems: "center",
    marginBottom: 40,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  bestLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.4)",
    letterSpacing: 3,
  },
  bestValue: {
    fontSize: 28,
    fontWeight: "800",
    color: "#ffffff",
    marginTop: 4,
  },
  retryButton: {
    borderRadius: 25,
    overflow: "hidden",
  },
  retryButtonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 48,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: 3,
  },
  menuText: {
    fontSize: 14,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.5)",
    marginTop: 24,
    letterSpacing: 2,
  },
  legalLinks: {
    flexDirection: "row",
    marginTop: 24,
    gap: 24,
  },
  legalLink: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legalLinkText: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.5)",
  },
});
