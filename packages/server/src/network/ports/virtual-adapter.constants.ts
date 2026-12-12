/* @layer core @kind config */
const VIRTUAL_NAME = /virtualbox|vbox|vmware|vmnet|hyper-v|vethernet|wsl|docker|veth|br-|virbr|tailscale|zerotier|loopback|bluetooth|pseudo/i;

const VIRTUAL_MAC_PREFIXES = ['0a:00:27', '00:50:56', '00:0c:29', '00:05:69', '00:15:5d', '00:1c:42'];

const LINK_LOCAL_PREFIX = '169.254.';

export { LINK_LOCAL_PREFIX, VIRTUAL_MAC_PREFIXES, VIRTUAL_NAME };
