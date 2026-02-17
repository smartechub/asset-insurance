import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.claims.list.path, async (req, res) => {
    const claims = await storage.getClaims();
    res.json(claims);
  });

  app.get(api.claims.get.path, async (req, res) => {
    const claim = await storage.getClaim(Number(req.params.id));
    if (!claim) {
      return res.status(404).json({ message: "Claim not found" });
    }
    res.json(claim);
  });

  app.post(api.claims.create.path, async (req, res) => {
    try {
      const input = api.claims.create.input.parse(req.body);
      const claim = await storage.createClaim(input);
      res.status(201).json(claim);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.claims.update.path, async (req, res) => {
    try {
      const input = api.claims.update.input.parse(req.body);
      const claim = await storage.updateClaim(Number(req.params.id), input);
      if (!claim) {
        return res.status(404).json({ message: "Claim not found" });
      }
      res.json(claim);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed database
  const existingClaims = await storage.getClaims();
  if (existingClaims.length === 0) {
    await storage.createClaim({
      employeeId: "EMP001",
      employeeName: "John Doe",
      inventoryNo: "INV-2023-001",
      assetType: "Laptop",
      damageDate: "2023-10-15",
      serialNo: "SN123456789",
      claimStatus: "Pending",
      employeeFileChargeStatus: "Pending",
      payableAmount: "1500.00",
      recoverAmount: "0.00",
      fileCharge: "0.00",
      remark: "Screen cracked during transport",
    });
  }

  return httpServer;
}
