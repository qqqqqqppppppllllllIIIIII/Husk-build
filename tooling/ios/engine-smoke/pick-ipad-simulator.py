#!/usr/bin/env python3
"""Prints the UDID of an iPad simulator on the newest iOS runtime.

Prefers one the runner image already ships (always compatible with its runtime)
and otherwise creates one; the bare `iPad-Pro` device type is rejected as
incompatible by newer runtimes, so it is never picked.
"""
import json
import subprocess
import sys


def simctl(*args):
    return json.loads(subprocess.check_output(['xcrun', 'simctl', *args, '-j']))


def main():
    devices = simctl('list', 'devices', 'available')['devices']
    for runtime in sorted((name for name in devices if 'iOS' in name), reverse=True):
        for device in devices[runtime]:
            if device['name'].startswith('iPad'):
                print(device['udid'])
                return 0
    runtimes = [item for item in simctl('list', 'runtimes')['runtimes']
                if item['platform'] == 'iOS' and item['isAvailable']]
    types = [item for item in simctl('list', 'devicetypes')['devicetypes']
             if item['name'].startswith('iPad')
             and item['identifier'] != 'com.apple.CoreSimulator.SimDeviceType.iPad-Pro']
    if not runtimes or not types:
        return 'No iPad simulator and no usable iPad device type'
    udid = subprocess.check_output(['xcrun', 'simctl', 'create', 'dsh-ipad',
                                    types[-1]['identifier'], runtimes[-1]['identifier']], text=True)
    print(udid.strip())
    return 0


if __name__ == '__main__':
    sys.exit(main())
