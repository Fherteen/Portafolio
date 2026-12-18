"use client";

import { useSyncExternalStore } from "react";
import { fallbackRepos } from "@/data/repos";
import { fetchRepos, type RepoResult } from "./github";

export interface RepoState extends RepoResult {
  loading: boolean;
}

/**
 * Estado compartido a nivel de módulo: aunque varios componentes usen
 * el hook (contador de la pestaña, lista, inicio), la API se consulta
 * una sola vez por visita.
 */
const initialState: RepoState = {
  repos: fallbackRepos,
  source: "fallback",
  loading: true,
};

let state = initialState;
let started = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!started) {
    started = true;
    fetchRepos().then((result) => {
      state = { ...result, loading: false };
      listeners.forEach((notify) => notify());
    });
  }
  return () => {
    listeners.delete(listener);
  };
}

export function useGithubRepos(): RepoState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initialState,
  );
}
