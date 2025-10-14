"use client"
import Particles from "react-tsparticles";
import {  loadSlim } from "tsparticles-slim"
import { loadFull} from "tsparticles";
import { useMemo,  useCallback } from "react";

export default function ParticlesCompnent() {
    const options = useMemo(() => {
        return {}
    }, [])
    const particlesInit  = useCallback((engine) => {
            loadSlim(engine)

    })
    return <  Particles init={particlesInit} options={options}  />

}