import { src as zeForth } from "../zeForth_stripped.js";

const src = zeForth.concat(`
  # .org __domain_start

  # - todo: move this section to apropos file
  : RK_CTB_base
  .dhw (LIT_32bit)
  .dw  0x0000FC00
  .dhw EXIT
  
  : RK_CTB_common
  .dhw RK_CTB_base R> H@ + EXIT

  : RK_CTB_GR0
  .dhw RK_CTB_common 0x0000
  : RK_CTB_GR1
  .dhw RK_CTB_common 0x0004
  : RK_CTB_GR2
  .dhw RK_CTB_common 0x0008
  : RK_CTB_GR3
  .dhw RK_CTB_common 0x000C
  : RK_CTB_FR2
  .dhw RK_CTB_common 0x0010
  : RK_CTB_GR4
  .dhw RK_CTB_common 0x0018
  : RK_CTB_GR5
  .dhw RK_CTB_common 0x001C
  

  # -
  
  # todo: setup the Call Transfer Block


  # TymnetBaseAdapterCreator(kt+5, SpaceBank, Meter, send_base_a_packet ; => rc, recieve_a_packet, TymnetBaseLicenseKey ; )
  # follows the Lemcom '83 protocol

  # todo:
  #  1. get three nodes from SpaceBank and construct a domain
  #  2. save SpaceBank and Meter to apropos domain keyslots
  #  3. save send_base_a_packet  to apropos domain keyslot
  
`);

export { src };
