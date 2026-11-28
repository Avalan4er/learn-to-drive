import {
  createContext,
  type Dispatch,
  type ReactNode,
  useContext,
  useReducer,
} from "react";
import { contentVersion } from "../content/index";
import type { Progress } from "../domain/types";
import { emptyProgress, loadProgress, saveProgress } from "../storage/progress";

export type AppState = {
  progress: Progress;
  /** True when the stored blob was unreadable and had to be backed up. */
  corrupted: boolean;
  dispatch: Dispatch<Progress>;
};

function init(): AppState {
  const { progress, corrupted } = loadProgress();
  const state = progress ?? emptyProgress(contentVersion, Date.now());
  return { progress: state, corrupted, dispatch: () => {} };
}

function reducer(state: AppState, progress: Progress): AppState {
  saveProgress(progress);
  return { ...state, progress };
}

const context = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const state = useReducer(reducer, undefined, init);
  return (
    <context.Provider value={{ ...state[0], dispatch: state[1] }}>
      {children}
    </context.Provider>
  );
}

export function useApp(): AppState {
  const state = useContext(context);
  if (state === null) throw new Error("AppProvider is missing");
  return state;
}
