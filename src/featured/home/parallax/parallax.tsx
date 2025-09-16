import { gsap } from "gsap";
import { FC, useEffect, useRef, useState } from "react";
import { OrbitControls, useGLTF, useTexture } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, Button, Stack } from "@mantine/core";
// @ts-ignore
import { useTranslation } from "react-i18next";

import classes from "./parallax.module.pcss";

const LaysModel: FC<{ rotationY: number }> = ({ rotationY }) => {
  const { scene } = useGLTF(
    "/models/lays_classic__hd_textures__free_download.glb",
  );
  const modelRef = useRef<THREE.Object3D>(null);
  const newTexture = useTexture("/models/ppp.png");

  useEffect(() => {
    scene.traverse((object: any) => {
      if (object.isMesh && object.material) {
        object.material.map = newTexture;
        object.material.needsUpdate = true;
      }
    });
  }, [scene, newTexture]);

  useFrame(() => {
    if (modelRef.current) {
      modelRef.current.rotation.y = THREE.MathUtils.lerp(
        modelRef.current.rotation.y,
        rotationY,
        0.05,
      );
    }
  });

  return <primitive object={scene} ref={modelRef} scale={30} />;
};

const Parallax: FC = () => {
  const [rotationY, setRotationY] = useState(0);
  const [isAnimate, setIsAnimate] = useState(false);
  const frame1Ref = useRef(null);
  const frame2Ref = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const { t } = useTranslation();

  const toggleRotation = () => {
    setRotationY((prev: number): number => (prev === 0 ? Math.PI : 0));
    setIsAnimate((prev: boolean): boolean => !prev);
  };

  const tl = useRef<gsap.core.Timeline>();

  useEffect(() => {
    if (!frame1Ref.current || !frame2Ref.current) return;

    tl.current = gsap
      .timeline({ paused: true })

      .fromTo(frame1Ref.current, { zIndex: 3 }, { zIndex: 0, duration: 0 })
      .fromTo(text1Ref.current, { zIndex: 0 }, { zIndex: 1, duration: 0 })
      .fromTo(frame2Ref.current, { zIndex: 1 }, { zIndex: 2, duration: 0 })
      .fromTo(text2Ref.current, { zIndex: 2 }, { zIndex: 2, duration: 0 })

      .fromTo(
        frame1Ref.current,
        {
          x: "-100%",
        },
        {
          x: "0%",
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      )

      .fromTo(
        frame2Ref.current,
        {
          x: "0%",
        },
        {
          x: "100%",
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      )

      .fromTo(
        text1Ref.current,
        {
          x: "100%",
        },
        {
          x: "0%",
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      )

      .fromTo(
        text2Ref.current,
        {
          x: "0%",
        },
        {
          x: "-100%",
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      );
  }, []);

  useEffect(() => {
    if (!tl.current) return;

    if (isAnimate) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [isAnimate]);

  return (
    <Box className={classes.background}>
      <Box ref={frame1Ref} className={classes.box} />
      <Box ref={frame2Ref} className={classes.box} />
      <Box ref={text1Ref} className={classes.text}>
        PENNE
      </Box>
      <Box ref={text2Ref} className={classes.text}>
        SPAGHETTINI
      </Box>
      <Stack className={classes.backgroundStack}>
        <Canvas camera={{ position: [0, 0, 50], fov: 20 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[-5, 10, 5]} intensity={1.4} />

          <LaysModel rotationY={rotationY} />

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={false}
          />
        </Canvas>

        <Button
          radius="xl"
          variant="outline"
          color="dark"
          className={classes.backgroundStackButton}
          onClick={toggleRotation}>
          {t("parallax-button")}
        </Button>
      </Stack>
    </Box>
  );
};

export default Parallax;
