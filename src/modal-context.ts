"use client";

import { createContext } from "react";

// A portal covers the viewport. Only a true modal may intercept its outside clicks.
export const IsModal = createContext(true);
