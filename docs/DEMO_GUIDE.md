# Professor demonstration

Current repaired flow: choose any L00–L12 chapter, enter it, then use **Solve It For Me** in the Professor playback controls. Pause, Next Step, Replay Step and Skip Animation all operate on real simulation actions. Completion is a separate SIGNAL window; choose **Return to Story** (or **Continue to Concourse Plaza** for L00) to see the authored reveal. In Student View, invitations wait for **Teleport to Training Grounds**, and **Not Yet** preserves the invitation.

1. Start the game and choose **Professor view**. Select **L01** and **Enter chapter**. Minimize the conversation to keep the equipment visible.
2. Open **Cables**, take a cable, close the panel, select **PC-01**, then **Attach connector** at ETH0. Select **SW-01** and attach to ETH1. Repeat from PC-02 to ETH2.
3. In SW-01's **Terminal**, execute each line:

   ```text
   enable
   configure terminal
   hostname SW-LAB
   enable secret your-demo-secret
   end
   copy running-config startup-config
   ```

4. Open the Work Order Board and choose **Begin Do It Yourself Mission** if demonstrating manual validation. Select PC-01 → **Diagnostics** and ping `192.168.1.20`. Completion opens SIGNAL results; **Return to Story** teleports to the authored conversation. Student saves remain unchanged by Professor playback.
5. Tool Tablet → **Link Inspector**. Detach an end. Observe LINK DOWN. Reattach it through the matching device/socket and verify LINK UP. Repeat ping to distinguish a physical link from IP reachability.
6. Open **Demo controls**, select L03 and load the fault scenario. Inspect PC gateways and R1's disabled interface. Use the GUI or supported IOS commands to repair them. Ping PC-02 at `172.16.20.20` from PC-01.
7. Demonstrate L07: SW-HR's trunk is missing a VLAN. Inspect allowed VLANs and confirm the failed cross-VLAN path before repairing it.
8. Demonstrate L11 or L12 using **Load configured demo snapshot** to establish the good baseline, then compare with **Load authored fault scenario**. The configured snapshot does not award a campaign result by itself.
9. In Demo controls, use **Play scene** for any exact screenplay scene. Preview **Stay** and **Return home** independently.
10. Return to the menu → **Freeplay sandbox**. Use **Start empty sandbox**, spawn a PC and switch, cable them, configure addresses and save/load the independent sandbox.

For student presentation, start **Begin your story** and show the classroom and Roleforge before the networking activity. SIGNAL is a private deterministic guide; ordinary NPCs do not see or respond to its windows.

The conceptual observation bench explicitly labels STP, FHRP, TCP/UDP and dynamic IPv6 as simplified guided material. Do not describe those cards as complete protocol simulations.
