//tabulacionxd
import {
  dell,
  hp,
  laptop,
  printer1,
  printer2,
  printer3,
  printer4,
  printer5,
  printer6,
  printer7,
  printer8,
  printer9,
  scanner1,
  scanner2,
  scanner3,
  scanner4,
  scanner5,
  tablet
} from '../assets/images.js'

//aqui estan los escaneres
//los precios los invente xd
export var scanners = [
  {
    id: 'scanner-1',
    nombre: 'Escáner Fujitsu',
    modelo: 'fi-7160',
    precio: 7000,
    imagen: scanner1
  },
  {
    id: 'scanner-2',
    nombre: 'Escáner Fujitsu',
    modelo: 'fi-7260',
    precio: 8500,
    imagen: scanner2
  },
  {
    id: 'scanner-3',
    nombre: 'Escáner Epson WorkForce',
    modelo: 'DS-530',
    precio: 6200,
    imagen: scanner3
  },
  {
    id: 'scanner-4',
    nombre: 'Escáner Canon imageFORMULA',
    modelo: 'DR-C225',
    precio: 5400,
    imagen: scanner4
  },
  {
    id: 'scanner-5',
    nombre: 'Escáner HP ScanJet Pro',
    modelo: '3500 f1',
    precio: 9800,
    imagen: scanner5
  }
]

//aqui pongo las impresoras, hay 9
export var printers = [
  {
    id: 'printer-1',
    nombre: 'Impresora Matricial Epson',
    modelo: 'LX-300+II',
    precio: 1850,
    imagen: printer1
  },
  {
    id: 'printer-2',
    nombre: 'Impresora LaserJet Enterprise HP',
    modelo: 'M611dn',
    precio: 6500,
    imagen: printer2
  },
  {
    id: 'printer-3',
    nombre: 'Impresora Matricial Epson',
    modelo: 'LX300',
    precio: 1500,
    imagen: printer3
  },
  {
    id: 'printer-4',
    nombre: 'Impresora LaserJet Enterprise HP',
    modelo: 'M612dn',
    precio: 7200,
    imagen: printer4
  },
  {
    id: 'printer-5',
    nombre: 'Impresora EcoTank EPSON 20',
    modelo: 'M1180',
    precio: 2300,
    imagen: printer5
  },
  {
    id: 'printer-6',
    nombre: 'Impresora LaserJet Enterprise HP',
    modelo: 'M612dn',
    precio: 7200,
    imagen: printer6
  },
  {
    id: 'printer-7',
    nombre: 'Impresora Multifuncional Epson EcoTank',
    modelo: 'L3250',
    precio: 2100,
    imagen: printer7
  },
  {
    id: 'printer-8',
    nombre: 'Impresora LaserJet Pro HP',
    modelo: 'M404dn',
    precio: 3900,
    imagen: printer8
  },
  {
    id: 'printer-9',
    nombre: 'Impresora Térmica POS Epson',
    modelo: 'TM-T20III',
    precio: 1250,
    imagen: printer9
  }
]

//estas son las compus
export var computers = [
  {
    id: 'computer-1',
    nombre: 'PC Dell Optiplex',
    modelo: '7090',
    precio: 5200,
    imagen: dell
  },
  {
    id: 'computer-2',
    nombre: 'Portátil HP Pavilion',
    modelo: 'Pavilion',
    precio: 6800,
    imagen: hp
  },
  {
    id: 'computer-3',
    nombre: 'Laptop Lenovo IdeaPad',
    modelo: 'IdeaPad',
    precio: 4500,
    imagen: laptop
  },
  {
    id: 'computer-4',
    nombre: 'Tablet Microsoft Surface',
    modelo: 'Surface',
    precio: 5900,
    imagen: tablet
  }
]
