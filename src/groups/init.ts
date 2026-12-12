import { CanvasPointData } from "../canvasReader/canvasReading";
import { DisableGroups, EnableGroups } from "../types/groupController";
import { GroupAction, GroupIndividualAction, HitBox } from "../types/groups";
import { GroupInput } from "../types/particleReader";
import {
  GroupSubBufferDataPackage,
  getAvailableParticleRange,
  getGroupSubBufferRange,
  updateGroupSubBuffer,
} from "../utils/groupController";
import { convertStringValue } from "../utils/groupPos";
import { applyBaseColorsToFreeParticles } from "../particles/color";

export const initGroups = () => {
  const disableGroups: DisableGroups = (groupIds: number[]) => {
    for (const indx in groupIds) {
      const groupId = groupIds[indx];
      if (particles.pGroups[groupId])
        particles.pGroups[groupId].enabled = false;
    }
  };
  const enableGroups: EnableGroups = (groupIds: number[]) => {
    for (const indx in groupIds) {
      const groupId = groupIds[indx];
      if (particles.pGroups[groupId]) particles.pGroups[groupId].enabled = true;
    }
  };
  const setGroupLifetime = (
    groupIds: number[],
    lifetime: number,
    offset?: number
  ) => {
    if (particles.gl && particles.glDeps) {
      const ranges = getGroupSubBufferRange(groupIds, particles.pGroups).filter(
        (range) => range.startIndx >= 0 && range.endIndx > range.startIndx
      );
      const rOffset = offset ?? particles.options.lifetimeOffsetRng;
      for (const i in ranges) {
        const range = ranges[i];
        const lifetimeBuffer = new Float32Array(
          range.endIndx - range.startIndx
        ).map(() => {
          return lifetime + (Math.random() * (rOffset * 2) - rOffset);
        });
        const gsbdp: GroupSubBufferDataPackage = {
          gl: particles.gl,
          deps: particles.glDeps,
          startIndx: range.startIndx,
          amountOfParticles: range.endIndx - range.startIndx,
        };
        updateGroupSubBuffer(gsbdp, "lifetime", lifetimeBuffer, 1);
      }
      particles.gl.bindBuffer(particles.gl.ARRAY_BUFFER, null);
      for (const i in groupIds) {
        const id = groupIds[i];
        if (particles.pGroups[id]) {
          particles.pGroups[id].lifetime = lifetime + rOffset * 2;
        }
      }
    }
  };
  /**
   * Remove every group.
   * - useLifetime true: set each group's lifetime to 0 so its particles fade
   *   out; the render loop removes the groups once their lifetime runs out.
   * - otherwise: remove the groups right away and release their particles
   *   (their destination group is reset so they are no longer drawn).
   */
  const deleteAllGroups = (useLifetime?: boolean) => {
    const groupIds = Object.keys(particles.pGroups).map(Number);
    if (groupIds.length === 0) return;
    if (useLifetime && particles.gl && particles.glDeps) {
      setGroupLifetime(groupIds, 0);
      return;
    }
    if (particles.gl && particles.glDeps) {
      const gl = particles.gl;
      for (const id of groupIds) {
        const group = particles.pGroups[id];
        const amountOfParticles = group.endIndx - group.startIndx;
        if (amountOfParticles <= 0) continue;
        //dest z of -1 means "no group"
        const dest = new Float32Array(amountOfParticles * 3);
        for (let i = 2; i < dest.length; i += 3) dest[i] = -1;
        const gsbdp: GroupSubBufferDataPackage = {
          gl,
          deps: particles.glDeps,
          startIndx: group.startIndx,
          amountOfParticles,
        };
        updateGroupSubBuffer(gsbdp, "dest", dest, 3);
        updateGroupSubBuffer(
          gsbdp,
          "lifetime",
          new Float32Array(amountOfParticles).fill(-1),
          1
        );
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
    }
    for (const id of groupIds) delete particles.pGroups[id];
    //released particles fade back to their base color
    applyBaseColorsToFreeParticles();
  };
  const addFromPoints = (pointData: CanvasPointData, gInput: GroupInput) => {
    if (particles.gl && particles.glDeps && particles.pGroups) {
      const { points } = pointData;
      const centerX = convertStringValue(
        "50%",
        (particles.glCE?.width ?? particles.glSize.width * particles.dpi) /
          particles.dpi
      );
      const centerY = convertStringValue(
        "50%",
        (particles.glCE?.height ?? particles.glSize.height * particles.dpi) /
          particles.dpi
      );
      const amountOfParticles = gInput?.allocatedParticles ?? 1000;
      const group = gInput.group;
      //find an unassigned group
      if (!group) {
      }

      const gl = particles.gl;
      const deps = particles.glDeps;
      const groups = particles.pGroups;
      const range = getAvailableParticleRange(
        groups,
        amountOfParticles,
        particles.options.particleCount,
        group,
        particles.options
      );
      if (range) {
        const { startIndx } = range;
        //iteration amount

        const ia = points.length / amountOfParticles;
        const getRandIa = (indx: number) => {
          const newIdx = Math.floor(Math.random() * ia + indx);
          return Math.floor(newIdx >= points.length ? indx : newIdx);
        };
        const updatedBuffer = new Float32Array(amountOfParticles * 3);
        //updated color buffer - ubc
        const ucb = new Float32Array(amountOfParticles * 4);
        //update lifetime (in case the previous group owner deleted them and they now have a lifetime of 0)
        const lifetimeBuffer = new Float32Array(amountOfParticles).fill(-1);
        //assign the new buffer data based off of the point data we get from the canvas render.

        const pdr = gInput.prtclDstRng ?? particles.options.prtclDstRng;
        for (let i = 0; i < amountOfParticles; i++) {
          const point = points[getRandIa(Math.floor(i * ia))];
          const bfi1 = i * 3;
          const bfi2 = i * 4;
          const offsetX = Math.random() * pdr * 2 - pdr;
          const offsetY = Math.random() * pdr * 2 - pdr;

          updatedBuffer[bfi1] = (point?.pos?.x ?? 0) - centerX + offsetX;
          updatedBuffer[bfi1 + 1] = (point?.pos?.y ?? 0) - centerY + offsetY;
          updatedBuffer[bfi1 + 2] = group;

          ucb[bfi2] = (point?.color?.R ?? 0) / 255;
          ucb[bfi2 + 1] = (point?.color?.G ?? 0) / 255;
          ucb[bfi2 + 2] = (point?.color?.B ?? 0) / 255;
          ucb[bfi2 + 3] = 1;
        }

        const gsbdp: GroupSubBufferDataPackage = {
          gl,
          deps,
          startIndx,
          amountOfParticles,
        };

        const hitbox: HitBox = {
          offsetX: (pointData.maxX + pointData.minX) / 2 - centerX,
          offsetY: (pointData.maxY + pointData.minY) / 2 - centerY,
          width: pointData.maxX - pointData.minX,
          height: pointData.maxY - pointData.minY,
        };

        //update the dest position buffer
        updateGroupSubBuffer(gsbdp, "dest", updatedBuffer, 3);
        //update the dest color buffer
        updateGroupSubBuffer(gsbdp, "dest_color", ucb, 4);
        //reset the lifetime on the particles
        updateGroupSubBuffer(gsbdp, "lifetime", lifetimeBuffer, 1);
        //unbind the buffers
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        particles.pGroups[group] = {
          startIndx: startIndx,
          endIndx: amountOfParticles + startIndx,
          xPos: gInput.xPos ?? "50%",
          yPos: gInput.yPos ?? "50%",
          scaleX: gInput?.scaleX ?? "100%",
          scaleY: gInput?.scaleY ?? "100%",
          rot: ((gInput?.rot ?? 0) / 180) * 3.14,
          action: gInput?.action,
          enabled: gInput?.enabled ?? true,
          radius: gInput?.radius ?? 6,
          softness: gInput?.softness,
          hitbox: hitbox,
          held: false,
          dragging: false,
          clickCallback: gInput?.clickCallback,
          clickUpCallback: gInput?.clickUpCallback,
          onDragStart: gInput?.onDragStart,
          onDragEnd: gInput?.onDragEnd,
          onDrag: gInput?.onDrag,
        };
      }
    }
  };

  particles.addFromPoints = addFromPoints;
  particles.deleteAllGroups = deleteAllGroups;
  particles.setGroupLifetime = setGroupLifetime;
  particles.enableGroups = enableGroups;
  particles.disableGroups = disableGroups;
  particles.groupAction = (
    action: GroupAction | GroupIndividualAction,
    group: number
  ) => {
    if (particles.pGroups[group]) particles.pGroups[group].action = action;
  };

  return true;
};
