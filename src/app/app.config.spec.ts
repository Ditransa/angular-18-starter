import { HttpBackend, HttpXhrBackend } from '@angular/common/http';
import { NgZone } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { appConfig } from './app.config';

describe('appConfig', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
  });

  it('should run application callbacks inside the Angular zone', () => {
    const zone = TestBed.inject(NgZone);
    expect(zone.run(() => NgZone.isInAngularZone())).toBeTrue();
  });

  it('should use XMLHttpRequest for HTTP requests', () => {
    expect(TestBed.inject(HttpBackend)).toBeInstanceOf(HttpXhrBackend);
  });
});
