import * as express from "express";

declare global {
  namespace Express {
    interface Request {
      query: Record<string, string | string[] | undefined>;
      params: Record<string, string>;
    }
  }
}
